import { describe, expect, expectTypeOf, it, vi } from "vitest";
import { Luoda, LuodaError, VERSION } from "./index.js";

const TOKEN = `luoda_pat_${"a".repeat(64)}`;

function mockFetch(response: () => Response) {
  const calls: { url: string; init: RequestInit }[] = [];
  const fetch = vi.fn(async (url: string | URL | Request, init?: RequestInit) => {
    calls.push({ url: String(url), init: init ?? {} });
    return response();
  });
  return { fetch: fetch as unknown as typeof globalThis.fetch, calls };
}

const json = (body: unknown, init: ResponseInit = {}) =>
  new Response(JSON.stringify(body), { status: 200, ...init, headers: { "content-type": "application/json", ...init.headers } });

describe("Luoda client", () => {
  it("needs a token", () => {
    expect(() => new Luoda({ token: "" })).toThrow(TypeError);
  });

  it("sends the token, user agent and JSON body to the default base URL", async () => {
    const { fetch, calls } = mockFetch(() => json({ id: "p1" }));
    const luoda = new Luoda({ token: TOKEN, fetch, userAgent: "nightly-export" });
    await luoda.blog.createPost("site-1", { title: "Hello" } as never);
    expect(calls[0].url).toBe("https://api.luodastudio.com/api/sites/site-1/posts");
    expect(calls[0].init.method).toBe("POST");
    const headers = calls[0].init.headers as Record<string, string>;
    expect(headers.authorization).toBe(`Bearer ${TOKEN}`);
    expect(headers["user-agent"]).toBe(`luodastudio-sdk/${VERSION} nightly-export`);
    expect(headers["content-type"]).toBe("application/json");
    expect(JSON.parse(String(calls[0].init.body))).toEqual({ title: "Hello" });
  });

  it("encodes path parameters and refuses dot segments", async () => {
    const { fetch, calls } = mockFetch(() => json({ ok: true }));
    const luoda = new Luoda({ token: TOKEN, fetch, baseUrl: "http://localhost:4099/api/" });
    await luoda.blog.deleteAuthor("site 1", "a/b");
    expect(calls[0].url).toBe("http://localhost:4099/api/sites/site%201/authors/a%2Fb");
    await expect(luoda.blog.deleteAuthor("site-1", "..")).rejects.toThrow(TypeError);
  });

  it("builds a query string and skips empty values", async () => {
    const { fetch, calls } = mockFetch(() => json([]));
    const luoda = new Luoda({ token: TOKEN, fetch });
    await luoda.billing.getPayments({ siteId: undefined });
    await luoda.billing.getPayments({ siteId: "s&1" });
    expect(calls[0].url).toBe("https://api.luodastudio.com/api/billing/payments");
    expect(calls[1].url).toBe("https://api.luodastudio.com/api/billing/payments?siteId=s%261");
  });

  it("returns CSV exports as text and empty responses as undefined", async () => {
    const csv = mockFetch(() => new Response("id,total\n1,20\n", { headers: { "content-type": "text/csv" } }));
    expect(await new Luoda({ token: TOKEN, fetch: csv.fetch }).commerce.exportOrders("site-1")).toBe("id,total\n1,20\n");
    const empty = mockFetch(() => new Response(null, { status: 204 }));
    expect(await new Luoda({ token: TOKEN, fetch: empty.fetch }).blog.deleteAuthor("s", "a")).toBeUndefined();
  });

  it("sends multipart bodies as form data without a timeout", async () => {
    const { fetch, calls } = mockFetch(() => json({ ok: true }));
    const luoda = new Luoda({ token: TOKEN, fetch });
    await luoda.plugins.analyzeBundle({ file: new Blob(["zip"]) });
    const body = calls[0].init.body as FormData;
    expect(body).toBeInstanceOf(FormData);
    expect(body.get("file")).toBeInstanceOf(Blob);
    expect((calls[0].init.headers as Record<string, string>)["content-type"]).toBeUndefined();
    expect(calls[0].init.signal).toBeUndefined();
  });

  it("applies the default timeout and a caller's signal to JSON calls", async () => {
    const { fetch, calls } = mockFetch(() => json({}));
    const controller = new AbortController();
    await new Luoda({ token: TOKEN, fetch }).account.getMe({ signal: controller.signal });
    expect(calls[0].init.signal).toBeInstanceOf(AbortSignal);
    expect(calls[0].init.signal).not.toBe(controller.signal);
  });

  it("throws a LuodaError carrying the API's own message, code and limits", async () => {
    const { fetch } = mockFetch(() =>
      json(
        { statusCode: 429, code: "RATE_LIMITED", message: "Too many requests. Wait a moment and try again.", retryAfterSec: 3392 },
        {
          status: 429,
          headers: { "x-ratelimit-limit": "30", "x-ratelimit-remaining": "0", "x-ratelimit-reset": "1791055553" },
        },
      ),
    );
    const error = await new Luoda({ token: TOKEN, fetch }).account.getMe().catch((e: unknown) => e);
    expect(error).toBeInstanceOf(LuodaError);
    const e = error as LuodaError;
    expect(e.status).toBe(429);
    expect(e.code).toBe("RATE_LIMITED");
    expect(e.message).toBe("Too many requests. Wait a moment and try again.");
    expect(e.retryAfterSec).toBe(3392);
    expect(e.rateLimit).toEqual({ limit: 30, remaining: 0, resetAt: 1791055553 });
    expect(e.method).toBe("GET");
    expect(e.path).toBe("/account/me");
  });

  it("keeps a 401's message instead of rewriting it", async () => {
    const { fetch } = mockFetch(() => json({ statusCode: 401, message: "Invalid bearer token" }, { status: 401 }));
    await expect(new Luoda({ token: TOKEN, fetch }).account.getMe()).rejects.toThrow("Invalid bearer token");
  });

  it("joins validation messages and falls back to the status line", async () => {
    const list = mockFetch(() => json({ message: ["title must be a string", "slug is too long"] }, { status: 400 }));
    await expect(new Luoda({ token: TOKEN, fetch: list.fetch }).account.getMe()).rejects.toThrow(
      "title must be a string slug is too long",
    );
    const bare = mockFetch(() => new Response("", { status: 502, statusText: "Bad Gateway" }));
    await expect(new Luoda({ token: TOKEN, fetch: bare.fetch }).account.getMe()).rejects.toThrow("502 Bad Gateway");
  });

  it("types responses from the API client's records", () => {
    const luoda = new Luoda({ token: TOKEN, fetch: mockFetch(() => json({})).fetch });
    expectTypeOf(luoda.commerce.exportOrders).returns.toEqualTypeOf<Promise<string>>();
    expectTypeOf(luoda.blog.deleteAuthor).parameters.toEqualTypeOf<
      [siteId: string, id: string, options?: import("./index.js").RequestOptions]
    >();
  });
});
