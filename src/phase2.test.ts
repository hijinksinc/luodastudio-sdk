import { createHmac } from "node:crypto";
import { Readable } from "node:stream";
import { describe, expect, it, vi } from "vitest";
import { Luoda, LuodaError, WEBHOOK_EVENTS, WebhookVerificationError, toFile, verifyWebhook } from "./index.js";

const TOKEN = `luoda_pat_${"b".repeat(64)}`;

function sequence(responses: Array<() => Response | Promise<Response>>) {
  const calls: string[] = [];
  let i = 0;
  const fetch = vi.fn(async (url: string | URL | Request, init?: RequestInit) => {
    calls.push(`${init?.method} ${String(url)}`);
    const next = responses[Math.min(i++, responses.length - 1)];
    return next();
  });
  return { fetch: fetch as unknown as typeof globalThis.fetch, calls };
}

const ok = () => new Response(JSON.stringify({ id: "u1" }), { headers: { "content-type": "application/json" } });
const status = (code: number, body: Record<string, unknown> = {}, headers: Record<string, string> = {}) => () =>
  new Response(JSON.stringify({ statusCode: code, ...body }), {
    status: code,
    headers: { "content-type": "application/json", ...headers },
  });

describe("retry", () => {
  it("is off unless asked for", async () => {
    const { fetch, calls } = sequence([status(503), ok]);
    await expect(new Luoda({ token: TOKEN, fetch }).account.getMe()).rejects.toBeInstanceOf(LuodaError);
    expect(calls).toHaveLength(1);
  });

  it("retries a read after a short 429 and a 503", async () => {
    vi.useFakeTimers();
    try {
      const { fetch, calls } = sequence([status(429, { retryAfterSec: 1 }), status(503), ok]);
      const pending = new Luoda({ token: TOKEN, fetch, retry: true }).account.getMe();
      await vi.runAllTimersAsync();
      await expect(pending).resolves.toEqual({ id: "u1" });
      expect(calls).toHaveLength(3);
    } finally {
      vi.useRealTimers();
    }
  });

  it("gives up at once on a long rate-limit window", async () => {
    const { fetch, calls } = sequence([status(429, { code: "RATE_LIMITED", retryAfterSec: 3392 }), ok]);
    const error = (await new Luoda({ token: TOKEN, fetch, retry: true }).account.getMe().catch((e: unknown) => e)) as LuodaError;
    expect(error.code).toBe("RATE_LIMITED");
    expect(calls).toHaveLength(1);
  });

  it("never retries a write", async () => {
    const { fetch, calls } = sequence([status(503), ok]);
    const luoda = new Luoda({ token: TOKEN, fetch, retry: { maxRetries: 5 } });
    await expect(luoda.blog.deleteAuthor("s", "a")).rejects.toBeInstanceOf(LuodaError);
    expect(calls).toHaveLength(1);
  });

  it("stops after maxRetries", async () => {
    vi.useFakeTimers();
    try {
      const { fetch, calls } = sequence([status(502)]);
      const pending = new Luoda({ token: TOKEN, fetch, retry: { maxRetries: 2 } }).account.getMe().catch((e) => e);
      await vi.runAllTimersAsync();
      expect(await pending).toBeInstanceOf(LuodaError);
      expect(calls).toHaveLength(3);
    } finally {
      vi.useRealTimers();
    }
  });
});

describe("toFile", () => {
  it("names bytes, strings and Node streams", async () => {
    const fromBytes = await toFile(new Uint8Array([1, 2, 3]), "a.bin", "application/octet-stream");
    expect(fromBytes.name).toBe("a.bin");
    expect(fromBytes.type).toBe("application/octet-stream");
    expect(fromBytes.size).toBe(3);
    const fromStream = await toFile(Readable.from([Buffer.from("he"), Buffer.from("llo")]), "b.txt");
    expect(await fromStream.text()).toBe("hello");
    const fromString = await toFile("id,name\n", "c.csv", "text/csv");
    expect(await fromString.text()).toBe("id,name\n");
  });

  it("keeps the filename when sent as multipart", async () => {
    let sent: FormData | null = null;
    const fetch = (async (_url: string, init: RequestInit) => {
      sent = init.body as FormData;
      return new Response("{}", { headers: { "content-type": "application/json" } });
    }) as unknown as typeof globalThis.fetch;
    await new Luoda({ token: TOKEN, fetch }).plugins.analyzeBundle({ file: await toFile(new Uint8Array([80, 75]), "acme.zip") });
    expect((sent!.get("file") as File).name).toBe("acme.zip");
  });
});

describe("verifyWebhook", () => {
  const secret = "whsec_test";
  const body = JSON.stringify({ id: "evt_1", event: "order.paid", siteId: "site-1", occurredAt: "2026-12-09T10:00:00.000Z", data: { orderId: "o1" } });
  const occurredAt = "2026-12-09T10:00:00.000Z";
  const sentAt = 1_800_000_000;
  const sign = (s: string, payload: string) => `sha256=${createHmac("sha256", s).update(payload).digest("hex")}`;
  const headers = (overrides: Record<string, string> = {}) => ({
    "X-Luoda-Event": "order.paid",
    "X-Luoda-Delivery": "dlv_1",
    "X-Luoda-Timestamp": occurredAt,
    "X-Luoda-Signature": sign(secret, `${occurredAt}.${body}`),
    "X-Luoda-Sent-At": String(sentAt),
    "X-Luoda-Sent-Signature": sign(secret, `${sentAt}.${occurredAt}.${body}`),
    ...overrides,
  });

  it("accepts a delivery signed the way the API signs it", async () => {
    const delivery = await verifyWebhook<{ orderId: string }>({ secret, body, headers: headers(), now: sentAt + 10 });
    expect(delivery).toMatchObject({ id: "evt_1", event: "order.paid", siteId: "site-1", sentAt });
    expect(delivery.data.orderId).toBe("o1");
  });

  it("returns only signed fields, so a resend under a new X-Luoda-Delivery has the same id", async () => {
    const first = await verifyWebhook({ secret, body, headers: headers(), now: sentAt + 10 });
    const resent = await verifyWebhook({ secret, body, headers: headers({ "X-Luoda-Delivery": "dlv_forged" }), now: sentAt + 20 });
    expect(Object.keys(resent).sort()).toEqual(["data", "event", "id", "occurredAt", "sentAt", "siteId"]);
    expect(resent).toEqual(first);
  });

  it("accepts a Headers object and a byte body", async () => {
    const delivery = await verifyWebhook({
      secret,
      body: new TextEncoder().encode(body),
      headers: new Headers(headers()),
      now: sentAt,
    });
    expect(delivery.event).toBe("order.paid");
  });

  it("rejects a changed body, a wrong secret and an old send time", async () => {
    const reason = (p: Promise<unknown>) => p.then(() => null, (e: WebhookVerificationError) => e.reason);
    expect(await reason(verifyWebhook({ secret, body: body.replace("o1", "o2"), headers: headers(), now: sentAt }))).toBe("bad_signature");
    expect(await reason(verifyWebhook({ secret: "other", body, headers: headers(), now: sentAt }))).toBe("bad_signature");
    expect(await reason(verifyWebhook({ secret, body, headers: headers(), now: sentAt + 301 }))).toBe("stale");
    expect(await reason(verifyWebhook({ secret, body, headers: headers({ "X-Luoda-Sent-Signature": "" }), now: sentAt }))).toBe("missing_header");
    expect(await reason(verifyWebhook({ secret, body, headers: headers({ "X-Luoda-Sent-Signature": "sha256=zz" }), now: sentAt }))).toBe("bad_signature");
  });

  it("refuses the older signature that never expires", async () => {
    const legacyOnly = headers({ "X-Luoda-Sent-Signature": headers()["X-Luoda-Signature"] });
    await expect(verifyWebhook({ secret, body, headers: legacyOnly, now: sentAt })).rejects.toBeInstanceOf(WebhookVerificationError);
  });

  it("lists the API's events", () => {
    expect(WEBHOOK_EVENTS).toContain("order.paid");
    expect(WEBHOOK_EVENTS).toContain("ping");
  });
});

type IterItem<F> = F extends (...args: never[]) => AsyncIterable<infer I> ? I : never;
type UntypedIterators = {
  [A in keyof Luoda]: {
    [M in keyof Luoda[A]]: M extends `iterate${string}`
      ? [IterItem<Luoda[A][M]>] extends [never]
        ? `${A & string}.${M & string}`
        : unknown extends IterItem<Luoda[A][M]>
          ? `${A & string}.${M & string}`
          : never
      : never;
  }[keyof Luoda[A]];
}[keyof Luoda];
const everyIteratorIsTyped: [UntypedIterators] extends [never] ? true : UntypedIterators = true;

describe("iterators", () => {
  function pages(handler: (url: URL) => unknown) {
    const seen: URL[] = [];
    const fetch = (async (input: string) => {
      const url = new URL(input);
      seen.push(url);
      return new Response(JSON.stringify(handler(url)), { headers: { "content-type": "application/json" } });
    }) as unknown as typeof globalThis.fetch;
    return { luoda: new Luoda({ token: TOKEN, fetch }), seen };
  }

  async function collect<T>(it: AsyncIterable<T>): Promise<T[]> {
    const out: T[] = [];
    for await (const item of it) out.push(item);
    return out;
  }

  it("has a typed item for every iterator", () => {
    expect(everyIteratorIsTyped).toBe(true);
  });

  it("walks offset pages of an object until a short page", async () => {
    const all = Array.from({ length: 5 }, (_, i) => ({ id: `p${i}` }));
    const { luoda, seen } = pages((url) => {
      const limit = Number(url.searchParams.get("limit"));
      const offset = Number(url.searchParams.get("offset"));
      return { posts: all.slice(offset, offset + limit), total: all.length, limit, offset };
    });
    const posts = await collect(luoda.blog.iteratePosts("site-1", { view: "summary" }, { pageSize: 2 }));
    expect(posts.map((p) => p.id)).toEqual(["p0", "p1", "p2", "p3", "p4"]);
    expect(seen.map((u) => u.search)).toEqual([
      "?view=summary&limit=2&offset=0",
      "?view=summary&limit=2&offset=2",
      "?view=summary&limit=2&offset=4",
    ]);
  });

  it("walks bare-array orders without withTotal", async () => {
    const { luoda, seen } = pages((url) => (url.searchParams.get("offset") === "0" ? [{ id: "o1" }, { id: "o2" }] : []));
    const orders = await collect(luoda.commerce.iterateOrders("site-1", { status: "paid" }, { pageSize: 2 }));
    expect(orders.map((o) => o.id)).toEqual(["o1", "o2"]);
    expect(seen).toHaveLength(2);
    expect(seen[0].searchParams.has("withTotal")).toBe(false);
  });

  it("follows nextCursor and sends no limit where the API has none", async () => {
    const { luoda, seen } = pages((url) =>
      url.searchParams.get("cursor") === "c2"
        ? { bookings: [{ id: "b3" }], nextCursor: null }
        : { bookings: [{ id: "b1" }, { id: "b2" }], nextCursor: "c2" },
    );
    const bookings = await collect(luoda.bookings.iterateBookings("site-1", { view: "past" }));
    expect(bookings.map((b) => b.id)).toEqual(["b1", "b2", "b3"]);
    expect(seen[0].searchParams.has("limit")).toBe(false);
    expect(seen[1].searchParams.get("cursor")).toBe("c2");
  });

  it("pages the audit log with createdAt|id and gift cards with the last id", async () => {
    const audit = pages((url) =>
      url.searchParams.has("before")
        ? [{ id: "a3", createdAt: "2026-12-07T00:00:00.000Z" }]
        : [
            { id: "a1", createdAt: "2026-12-09T00:00:00.000Z" },
            { id: "a2", createdAt: "2026-12-08T00:00:00.000Z" },
          ],
    );
    expect((await collect(audit.luoda.sites.iterateAuditLog("site-1", {}, { pageSize: 2 }))).length).toBe(3);
    expect(audit.seen[1].searchParams.get("before")).toBe("2026-12-08T00:00:00.000Z|a2");

    const cards = pages((url) => (url.searchParams.has("after") ? [] : [{ id: "g1" }, { id: "g2" }]));
    expect((await collect(cards.luoda.commerce.iterateGiftCards("site-1", {}, { pageSize: 2 }))).length).toBe(2);
    expect(cards.seen[1].searchParams.get("after")).toBe("g2");
  });

  it("stops early when the loop breaks", async () => {
    const { luoda, seen } = pages(() => ({ items: [{ id: "m1" }, { id: "m2" }], total: 99, limit: 2, offset: 0 }));
    for await (const item of luoda.media.iterateMedia("site-1", {}, { pageSize: 2 })) {
      expect(item.id).toBe("m1");
      break;
    }
    expect(seen).toHaveLength(1);
  });
});
