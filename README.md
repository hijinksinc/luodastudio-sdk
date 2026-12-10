# @luodastudio/sdk

The TypeScript client for the [luodastudio API](https://developer.luodastudio.com/api). Every endpoint a personal
access token can call has a typed method, with JSDoc that names the scope it needs and links to the reference.

```sh
npm install @luodastudio/sdk
```

Runs on Node 22.2 and later, Bun, Deno and Cloudflare Workers. ESM only (Node 22.12 and later can `require()` it). It
has no runtime dependencies. Don't use it in a browser: a token can reach every site on your account.

## Quick start

Create a token under **Account → API tokens** in the editor, then:

```ts
import { Luoda } from "@luodastudio/sdk";

const luoda = new Luoda({ token: process.env.LUODA_TOKEN! });

const [site] = await luoda.sites.listSites();
const post = await luoda.blog.createPost(site.id, {
  title: "Hello",
  slug: "hello",
  body: "<p>Written with the SDK.</p>",
  status: "draft",
});
```

Methods are grouped by area (`sites`, `blog`, `commerce`, `newsletter`, `bookings` and so on). Path parameters
come first, then the query or body, then per-request options.

## Client options

| Option | Default | |
| --- | --- | --- |
| `token` | required | A `luoda_pat_…` personal access token. |
| `baseUrl` | `https://api.luodastudio.com/api` | |
| `timeoutMs` | `60000` | Per request. Uploads have no timeout. |
| `retry` | off | `true` or `{ maxRetries, maxWaitSec }`. Retries GET requests on network errors, 502, 503 and 504, and on 429 when `Retry-After` is at most `maxWaitSec` (default 30). |
| `fetch` | global `fetch` | Bring your own, for tests or proxies. |
| `userAgent` | | Added after `luodastudio-sdk/<version>`. |
| `headers` | | Sent with every request. |

Every method takes a last `options` argument with `signal`, `timeoutMs`, `retry` and `headers` for that call.

## Errors

A response that isn't 2xx throws a `LuodaError`:

```ts
import { LuodaError } from "@luodastudio/sdk";

try {
  await luoda.blog.createPost(siteId, { title: "Hello", slug: "hello", body: "<p>Hi</p>" });
} catch (error) {
  if (error instanceof LuodaError && error.code === "TIER_REQUIRED") {
    console.log("This site's plan doesn't include that.");
  } else {
    throw error;
  }
}
```

`error.status`, `error.code` (a typed union of the API's codes), `error.message` (as the API sent it),
`error.retryAfterSec`, `error.rateLimit` (`limit`, `remaining`, `resetAt`) and `error.details`.

## Pagination

Paged lists have an `iterate…` method that fetches page after page:

```ts
for await (const order of luoda.commerce.iterateOrders(siteId, { status: "paid" })) {
  console.log(order.id, order.totalCents);
}
```

Pass `{ pageSize }` as the last argument to change the page size. Break out of the loop to stop early.

## Uploads

Upload bodies take a `Blob` or `File`. `toFile` turns bytes, a string or a stream into one:

```ts
import { readFile } from "node:fs/promises";
import { toFile } from "@luodastudio/sdk";

const file = await toFile(await readFile("cover.jpg"), "cover.jpg", "image/jpeg");
const media = await luoda.media.upload(siteId, { file });
```

## Verifying webhooks

```ts
import { verifyWebhook, WebhookVerificationError } from "@luodastudio/sdk";

export default {
  async fetch(request: Request, env: { LUODA_WEBHOOK_SECRET: string }) {
    try {
      const delivery = await verifyWebhook({
        secret: env.LUODA_WEBHOOK_SECRET,
        body: await request.text(),
        headers: request.headers,
      });
      if (delivery.event === "order.paid") {
        // delivery.data is the order.
      }
      return new Response("ok");
    } catch (error) {
      if (error instanceof WebhookVerificationError) return new Response(error.reason, { status: 400 });
      throw error;
    }
  },
};
```

Pass the raw body, before any JSON parsing. Deliveries older than five minutes are refused (`toleranceSec`).

## The luoda command

The package also installs `luoda`, a command for plugin and theme authors. It needs Node 22.2 or later.

```sh
npx @luodastudio/sdk plugin validate ./my-plugin
npm install --global @luodastudio/sdk
luoda theme pack ./my-theme
```

| Command | What it does |
| --- | --- |
| `luoda plugin pack [dir]` | Zips a plugin folder, leaving out hidden files, and checks the zip |
| `luoda plugin validate [dir or zip]` | Runs the platform's own plugin checks on your machine |
| `luoda plugin submit [dir or zip]` | Checks, then submits the plugin for review |
| `luoda plugin dev [dir or zip]` | Checks, then uploads it to your private plugin playground and prints a link to try it. `--watch` uploads the folder again on each change and deletes the build it replaced |
| `luoda theme pack [dir]` | Zips a theme folder and checks the zip |
| `luoda theme validate [dir or zip]` | Checks the files, assets and asset references of a theme package |
| `luoda theme submit [dir or zip]` | Checks, then submits the theme to the marketplace |
| `luoda theme upload <siteId> [dir or zip]` | Checks, then uploads it as the site's private theme and applies it to the draft. `--starter-content` adds its starter pages |

`pack` writes `<id>-<version>.zip` next to the folder, or where `--out` says. Add `--json` for output a script
can read. `submit`, `upload` and `dev` read a personal access token with write access from `LUODA_TOKEN`. The command
exits with 1 when a check or the API refuses, and with 2 when the command itself is wrong.

`plugin validate` runs the same code as the API's analyze endpoint, so a plugin that passes locally passes
there. A theme can still be refused at submission for things only the server knows, such as a slug that's
taken.

## Versions

The SDK is 0.x. A route that tokens can call is only removed or changed in a breaking way after 90 days' notice
in the [changelog](./CHANGELOG.md). Added routes and fields need no notice. Security fixes can ship at once and
are announced afterwards.

## About this repository

This repository is generated from the luodastudio monorepo, where the SDK is built from the API's own route
reference. Pull requests can't be merged here, but issues are welcome.

## License

MIT
