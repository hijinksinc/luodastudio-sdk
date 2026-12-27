# Changelog

## 0.4.0 (2026-12-27)

A security change to deleting DNS records, and app lookup for App store cards.

- **Breaking:** `domains.removeDnsRecord` takes a body before its options: `removeDnsRecord(siteId, id, recordId, body?, options?)`. If you pass request options as the fourth argument, move them to the fifth and pass `undefined` for the body. Deleting an MX record or the mail host's record now needs proof that it's you, sent in the body as `password` or `totpCode`. Other records delete as before, with no body.
- New `appStore.lookup` reads an app's name, a one-line description and its icon from an App Store or Google Play link.

### Added

- `appStore.lookup` (POST /sites/{siteId}/app-store/lookup)

## 0.3.0 (2026-12-10)

Plugin playground support.

- New `luoda plugin dev [folder|zip] [--watch]` checks a plugin, uploads it to your playground on plugins.luodastudio.com and prints a link that opens the newest build. With `--watch` it uploads again on each change and deletes the build it replaced. It needs a token with write access in `LUODA_TOKEN`.
- New client methods for playground builds: list, upload, get and delete builds, plus frame and preview links.

### Added

- `plugins.playgroundFrame` (POST /plugins/playground/builds/{buildId}/frames)
- `plugins.getPlaygroundBuild` (GET /plugins/playground/builds/{buildId})
- `plugins.listPlaygroundBuilds` (GET /plugins/playground/builds)
- `plugins.playgroundPreview` (POST /plugins/playground/builds/{buildId}/previews)
- `plugins.deletePlaygroundBuild` (DELETE /plugins/playground/builds/{buildId})
- `plugins.uploadPlaygroundBuild` (POST /plugins/playground/builds)

## 0.2.0 (2026-12-10)

Security fixes from the 9 December audit.

- **Breaking:** `verifyWebhook` no longer returns `deliveryId`. The `X-Luoda-Delivery` header isn't signed, so someone holding one real delivery could resend it under a new delivery id. Every field `verifyWebhook` returns is now covered by the signature. To skip deliveries you've already handled, use the body `id`, which stays the same across retries.
- `luoda theme pack` and `luoda plugin pack` name the zip after the folder when the manifest's name or version isn't a plain file name, so a manifest can no longer make pack write outside the folder's parent.

No method changes.

## 0.1.1 (2026-12-10)

No method changes.

## 0.1.0 (2026-12-10)

First release: 460 methods in 33 areas, for API a266f59fc358.
