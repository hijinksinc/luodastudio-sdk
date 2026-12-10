import type { WebhookEventName } from "./generated/webhook-events.js";

export { WEBHOOK_EVENTS, type WebhookEventName } from "./generated/webhook-events.js";

export const DEFAULT_WEBHOOK_TOLERANCE_SEC = 300;

export type WebhookHeaders = Headers | Record<string, string | string[] | undefined>;

export interface WebhookDelivery<T = Record<string, unknown>> {
  id: string;
  event: WebhookEventName | (string & {});
  siteId: string;
  occurredAt: string;
  data: T;
  deliveryId: string | null;
  sentAt: number;
}

export interface VerifyWebhookInput {
  secret: string;
  body: string | Uint8Array;
  headers: WebhookHeaders;
  toleranceSec?: number;
  now?: number;
}

export type WebhookVerificationReason = "missing_header" | "stale" | "bad_signature" | "bad_body";

export class WebhookVerificationError extends Error {
  readonly reason: WebhookVerificationReason;

  constructor(reason: WebhookVerificationReason, message: string) {
    super(message);
    this.name = "WebhookVerificationError";
    this.reason = reason;
  }
}

function header(headers: WebhookHeaders, name: string): string | null {
  if (headers instanceof Headers) return headers.get(name);
  const key = Object.keys(headers).find((k) => k.toLowerCase() === name);
  const value = key === undefined ? undefined : headers[key];
  if (Array.isArray(value)) return value[0] ?? null;
  return value ?? null;
}

function hexToBytes(hex: string): Uint8Array<ArrayBuffer> | null {
  if (!/^[0-9a-f]{64}$/i.test(hex)) return null;
  const out = new Uint8Array(32);
  for (let i = 0; i < 32; i++) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}

export async function verifyWebhook<T = Record<string, unknown>>(input: VerifyWebhookInput): Promise<WebhookDelivery<T>> {
  const sentAtRaw = header(input.headers, "x-luoda-sent-at");
  const occurredAt = header(input.headers, "x-luoda-timestamp");
  const signature = header(input.headers, "x-luoda-sent-signature");
  if (!sentAtRaw || !occurredAt || !signature) {
    throw new WebhookVerificationError(
      "missing_header",
      "The request is missing X-Luoda-Sent-At, X-Luoda-Timestamp or X-Luoda-Sent-Signature.",
    );
  }

  const sentAt = Number(sentAtRaw);
  const now = input.now ?? Math.floor(Date.now() / 1000);
  const tolerance = input.toleranceSec ?? DEFAULT_WEBHOOK_TOLERANCE_SEC;
  if (!Number.isInteger(sentAt) || Math.abs(now - sentAt) > tolerance) {
    throw new WebhookVerificationError("stale", "X-Luoda-Sent-At is too far from the current time.");
  }

  const provided = signature.startsWith("sha256=") ? hexToBytes(signature.slice("sha256=".length)) : null;
  if (!provided) throw new WebhookVerificationError("bad_signature", "The signature doesn't match.");

  const encoder = new TextEncoder();
  const bodyBytes = typeof input.body === "string" ? encoder.encode(input.body) : input.body;
  const prefix = encoder.encode(`${sentAtRaw}.${occurredAt}.`);
  const signed = new Uint8Array(prefix.length + bodyBytes.length);
  signed.set(prefix, 0);
  signed.set(bodyBytes, prefix.length);

  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(input.secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["verify"],
  );
  if (!(await crypto.subtle.verify("HMAC", key, provided, signed))) {
    throw new WebhookVerificationError("bad_signature", "The signature doesn't match.");
  }

  let parsed: Record<string, unknown>;
  try {
    parsed = JSON.parse(new TextDecoder().decode(bodyBytes)) as Record<string, unknown>;
  } catch {
    throw new WebhookVerificationError("bad_body", "The body isn't valid JSON.");
  }
  return {
    id: String(parsed.id),
    event: String(parsed.event),
    siteId: String(parsed.siteId),
    occurredAt: String(parsed.occurredAt),
    data: (parsed.data ?? {}) as T,
    deliveryId: header(input.headers, "x-luoda-delivery"),
    sentAt,
  };
}
