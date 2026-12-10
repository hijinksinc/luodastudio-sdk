import { errorFromResponse } from "./errors.js";
import { VERSION } from "./generated/version.js";

export const DEFAULT_BASE_URL = "https://api.luodastudio.com/api";
export const DEFAULT_TIMEOUT_MS = 60_000;

export type QueryValue = string | number | boolean | null | undefined;

export interface RetryOptions {
  maxRetries?: number;
  maxWaitSec?: number;
}

export interface LuodaOptions {
  token: string;
  retry?: RetryOptions | boolean;
  baseUrl?: string;
  fetch?: typeof fetch;
  timeoutMs?: number;
  userAgent?: string;
  headers?: Record<string, string>;
}

export interface RequestOptions {
  signal?: AbortSignal;
  retry?: RetryOptions | boolean;
  timeoutMs?: number;
  headers?: Record<string, string>;
}

export interface Call {
  method: string;
  path: string;
  query?: Record<string, QueryValue>;
  body?: unknown;
  multipart?: object | FormData;
  as?: "text" | "blob";
  options?: RequestOptions;
}

export interface Transport {
  send<T>(call: Call): Promise<T>;
}

export function seg(value: string): string {
  if (typeof value !== "string" || value === "" || value === "." || value === "..") {
    throw new TypeError(`Path parameter ${JSON.stringify(value)} is not valid.`);
  }
  return encodeURIComponent(value);
}

function queryString(query: Record<string, QueryValue> | undefined): string {
  if (!query) return "";
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value === undefined || value === null) continue;
    params.append(key, String(value));
  }
  const qs = params.toString();
  return qs ? `?${qs}` : "";
}

function appendField(form: FormData, key: string, value: unknown): void {
  if (value === undefined || value === null) return;
  if (value instanceof Blob) form.append(key, value);
  else if (value instanceof Uint8Array) form.append(key, new Blob([new Uint8Array(value)]));
  else if (Array.isArray(value)) for (const item of value) appendField(form, key, item);
  else if (typeof value === "object") form.append(key, JSON.stringify(value));
  else form.append(key, String(value));
}

function toFormData(body: object | FormData): FormData {
  if (body instanceof FormData) return body;
  const form = new FormData();
  for (const [key, value] of Object.entries(body)) appendField(form, key, value);
  return form;
}

function signalFor(timeoutMs: number, signal: AbortSignal | undefined): AbortSignal | undefined {
  const signals: AbortSignal[] = [];
  if (signal) signals.push(signal);
  if (timeoutMs > 0) signals.push(AbortSignal.timeout(timeoutMs));
  if (signals.length === 0) return undefined;
  return signals.length === 1 ? signals[0] : AbortSignal.any(signals);
}

async function readBody(res: Response, as: Call["as"]): Promise<unknown> {
  if (res.status === 204 || res.status === 205) return undefined;
  if (as === "blob") return res.blob();
  if (as === "text") return res.text();
  const type = res.headers.get("content-type") ?? "";
  if (type.includes("json")) {
    const text = await res.text();
    return text === "" ? undefined : JSON.parse(text);
  }
  if (type.startsWith("text/")) return res.text();
  return res.blob();
}

const SAFE_METHODS = new Set(["GET", "HEAD"]);
const RETRY_STATUSES = new Set([502, 503, 504]);

function retrySettings(value: RetryOptions | boolean | undefined): Required<RetryOptions> | null {
  if (!value) return null;
  const opts = value === true ? {} : value;
  return { maxRetries: opts.maxRetries ?? 2, maxWaitSec: opts.maxWaitSec ?? 30 };
}

function sleep(ms: number, signal: AbortSignal | undefined): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(signal.reason);
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      reject(signal?.reason);
    };
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

function backoffMs(attempt: number): number {
  return 500 * 2 ** attempt;
}

export function createTransport(options: LuodaOptions): Transport {
  const baseUrl = (options.baseUrl ?? DEFAULT_BASE_URL).replace(/\/+$/, "");
  const fetcher = options.fetch ?? globalThis.fetch;
  if (typeof fetcher !== "function") throw new TypeError("No fetch implementation is available.");
  const userAgent = `luodastudio-sdk/${VERSION}${options.userAgent ? ` ${options.userAgent}` : ""}`;

  return {
    async send<T>(call: Call): Promise<T> {
      const headers: Record<string, string> = {
        ...options.headers,
        ...call.options?.headers,
        accept: "application/json",
        "user-agent": userAgent,
        authorization: `Bearer ${options.token}`,
      };
      let body: BodyInit | undefined;
      if (call.multipart !== undefined) {
        body = toFormData(call.multipart);
      } else if (call.body !== undefined) {
        headers["content-type"] = "application/json";
        body = JSON.stringify(call.body);
      }
      const defaultTimeout = call.multipart !== undefined ? 0 : (options.timeoutMs ?? DEFAULT_TIMEOUT_MS);
      const timeoutMs = call.options?.timeoutMs ?? defaultTimeout;
      const url = `${baseUrl}${call.path}${queryString(call.query)}`;
      const retry = SAFE_METHODS.has(call.method) ? retrySettings(call.options?.retry ?? options.retry) : null;
      for (let attempt = 0; ; attempt++) {
        let res: Response;
        try {
          res = await fetcher(url, { method: call.method, headers, body, signal: signalFor(timeoutMs, call.options?.signal) });
        } catch (error) {
          const network = error instanceof TypeError;
          const waitMs = backoffMs(attempt);
          if (!retry || !network || attempt >= retry.maxRetries || waitMs > retry.maxWaitSec * 1000) throw error;
          await sleep(waitMs, call.options?.signal);
          continue;
        }
        if (res.ok) return (await readBody(res, call.as)) as T;
        const error = await errorFromResponse(res, call.method, call.path);
        if (retry && attempt < retry.maxRetries) {
          let waitMs: number | null = null;
          if (res.status === 429 && error.retryAfterSec !== undefined) waitMs = error.retryAfterSec * 1000;
          else if (RETRY_STATUSES.has(res.status)) waitMs = (error.retryAfterSec ?? 0) * 1000 || backoffMs(attempt);
          if (waitMs !== null && waitMs <= retry.maxWaitSec * 1000) {
            await sleep(waitMs, call.options?.signal);
            continue;
          }
        }
        throw error;
      }
    },
  };
}
