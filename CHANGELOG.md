# Changelog

## 0.2.0 (2026-12-10)

Security fixes from the 9 December audit.

- **Breaking:** `verifyWebhook` no longer returns `deliveryId`. The `X-Luoda-Delivery` header isn't signed, so someone holding one real delivery could resend it under a new delivery id. Every field `verifyWebhook` returns is now covered by the signature. To skip deliveries you've already handled, use the body `id`, which stays the same across retries.
- `luoda theme pack` and `luoda plugin pack` name the zip after the folder when the manifest's name or version isn't a plain file name, so a manifest can no longer make pack write outside the folder's parent.

No method changes.

## 0.1.1 (2026-12-10)

No method changes.

## 0.1.0 (2026-12-10)

First release: 460 methods in 33 areas, for API a266f59fc358.
