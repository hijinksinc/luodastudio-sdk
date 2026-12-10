import type { LuodaErrorCode } from "./generated/error-codes.js";

export type { LuodaErrorCode };

export interface RateLimit {
  limit: number;
  remaining: number;
  resetAt: number;
}

export interface LuodaErrorInit {
  status: number;
  message: string;
  method: string;
  path: string;
  code?: LuodaErrorCode | (string & {});
  retryAfterSec?: number;
  rateLimit?: RateLimit;
  details?: Record<string, unknown>;
}

export class LuodaError extends Error {
  readonly status: number;
  readonly method: string;
  readonly path: string;
  readonly code?: LuodaErrorCode | (string & {});
  readonly retryAfterSec?: number;
  readonly rateLimit?: RateLimit;
  readonly details?: Record<string, unknown>;

  constructor(init: LuodaErrorInit) {
    super(init.message);
    this.name = "LuodaError";
    this.status = init.status;
    this.method = init.method;
    this.path = init.path;
    this.code = init.code;
    this.retryAfterSec = init.retryAfterSec;
    this.rateLimit = init.rateLimit;
    this.details = init.details;
  }
}

function headerNumber(headers: Headers, name: string): number | undefined {
  const raw = headers.get(name);
  if (raw === null || raw.trim() === "") return undefined;
  const value = Number(raw);
  return Number.isFinite(value) ? value : undefined;
}

export function rateLimitOf(headers: Headers): RateLimit | undefined {
  const limit = headerNumber(headers, "x-ratelimit-limit");
  const remaining = headerNumber(headers, "x-ratelimit-remaining");
  const resetAt = headerNumber(headers, "x-ratelimit-reset");
  if (limit === undefined || remaining === undefined || resetAt === undefined) return undefined;
  return { limit, remaining, resetAt };
}

export async function errorFromResponse(res: Response, method: string, path: string): Promise<LuodaError> {
  const text = await res.text().catch(() => "");
  let body: Record<string, unknown> | undefined;
  try {
    const parsed: unknown = JSON.parse(text);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) body = parsed as Record<string, unknown>;
  } catch {
    body = undefined;
  }
  const raw = body?.message;
  let message = Array.isArray(raw) ? raw.map(String).join(" ") : typeof raw === "string" ? raw : "";
  if (!message.trim()) message = text.trim() && !body ? text.trim().slice(0, 500) : `${res.status} ${res.statusText}`.trim();
  const code = typeof body?.code === "string" ? body.code : undefined;
  const retryAfterSec =
    typeof body?.retryAfterSec === "number" ? body.retryAfterSec : headerNumber(res.headers, "retry-after");
  return new LuodaError({
    status: res.status,
    message,
    method,
    path,
    code,
    retryAfterSec,
    rateLimit: rateLimitOf(res.headers),
    details: body,
  });
}
