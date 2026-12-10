import { Luoda, LuodaError, WEBHOOK_EVENTS, toFile, verifyWebhook } from "../../dist/index.js";

const TOKEN = `luoda_pat_${"c".repeat(64)}`;
const encoder = new TextEncoder();

function respond(handler) {
  return async (input, init) => {
    const url = new URL(typeof input === "string" ? input : input.url);
    const out = await handler(url, init ?? {});
    return new Response(out.text ?? JSON.stringify(out.json), {
      status: out.status ?? 200,
      headers: { "content-type": out.type ?? "application/json", ...(out.headers ?? {}) },
    });
  };
}

async function hmacHex(secret, data) {
  const key = await crypto.subtle.importKey("raw", encoder.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const mac = new Uint8Array(await crypto.subtle.sign("HMAC", key, encoder.encode(data)));
  return [...mac].map((b) => b.toString(16).padStart(2, "0")).join("");
}

function check(name, condition) {
  if (!condition) throw new Error(`smoke check failed: ${name}`);
}

export async function runChecks() {
  const passed = [];

  const luoda = new Luoda({
    token: TOKEN,
    fetch: respond((url, init) => {
      if (url.pathname.endsWith("/account/me")) return { json: { id: "u1", auth: init.headers.authorization } };
      if (url.pathname.endsWith("/orders/export.csv")) return { text: "id\n1\n", type: "text/csv" };
      if (url.pathname.endsWith("/posts")) {
        const offset = Number(url.searchParams.get("offset"));
        return { json: { posts: offset < 4 ? [{ id: `p${offset}` }, { id: `p${offset + 1}` }] : [], total: 4, limit: 2, offset } };
      }
      if (url.pathname.endsWith("/plugins/bundles/analyze")) {
        return { json: { name: init.body.get("file").name } };
      }
      return { status: 429, json: { statusCode: 429, code: "RATE_LIMITED", message: "Too many requests.", retryAfterSec: 9 } };
    }),
  });

  const me = await luoda.account.getMe();
  check("json call", me.id === "u1" && me.auth === `Bearer ${TOKEN}`);
  passed.push("json call");

  check("csv as text", (await luoda.commerce.exportOrders("s1")) === "id\n1\n");
  passed.push("csv as text");

  const ids = [];
  for await (const post of luoda.blog.iteratePosts("s1", {}, { pageSize: 2 })) ids.push(post.id);
  check("iterator", ids.join(",") === "p0,p1,p2,p3");
  passed.push("iterator");

  const file = await toFile(new Uint8Array([80, 75, 3, 4]), "bundle.zip", "application/zip");
  check("multipart filename", (await luoda.plugins.analyzeBundle({ file })).name === "bundle.zip");
  passed.push("toFile + multipart");

  try {
    await luoda.sites.listSites();
    check("error thrown", false);
  } catch (error) {
    check("LuodaError", error instanceof LuodaError && error.code === "RATE_LIMITED" && error.retryAfterSec === 9);
  }
  passed.push("LuodaError");

  const body = JSON.stringify({ id: "e1", event: "order.paid", siteId: "s1", occurredAt: "2026-12-09T00:00:00.000Z", data: {} });
  const sentAt = Math.floor(Date.now() / 1000);
  const headers = {
    "x-luoda-timestamp": "2026-12-09T00:00:00.000Z",
    "x-luoda-sent-at": String(sentAt),
    "x-luoda-sent-signature": `sha256=${await hmacHex("whsec", `${sentAt}.2026-12-09T00:00:00.000Z.${body}`)}`,
  };
  const delivery = await verifyWebhook({ secret: "whsec", body, headers });
  check("webhook", delivery.event === "order.paid" && WEBHOOK_EVENTS.includes("order.paid"));
  let rejected = false;
  try {
    await verifyWebhook({ secret: "wrong", body, headers });
  } catch {
    rejected = true;
  }
  check("webhook rejects", rejected);
  passed.push("verifyWebhook");

  return passed;
}
