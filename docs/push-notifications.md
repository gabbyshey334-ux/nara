# Push notifications: backend contract

The frontend side is built (service worker `public/sw.js`, `src/lib/api/push.ts`, Settings → Notifications).
It stays labelled "Coming soon" until the backend below exists and `NEXT_PUBLIC_VAPID_PUBLIC_KEY` is set on the frontend.

## Keys
- Generate one VAPID key pair (e.g. `npx web-push generate-vapid-keys`).
- Public key → frontend env `NEXT_PUBLIC_VAPID_PUBLIC_KEY`.
- Private key → backend secret only. Subject: `mailto:` a Nara address.
- Sending: the `web-push` npm package.

## Endpoints (all cookie-authenticated, under /api/v1)
| Method | Path | Body | Notes |
|---|---|---|---|
| POST | `/me/push-subscriptions` | `{ subscription: { endpoint, keys: { p256dh, auth } }, userAgent, replaces? }` | Upsert by `endpoint`. One user can have several devices. `replaces` = old endpoint to delete (browser rotated it). |
| DELETE | `/me/push-subscriptions` | `{ endpoint }` | Remove this device. |
| POST | `/me/push-subscriptions/test` | none | Send a test notification to all of the user's devices. |
| GET | `/me/notification-preferences` | none | `{ preferences: { story_ready, publish_result, approval_due, pack_expiring, credits_low } }` (booleans, default true) |
| PUT | `/me/notification-preferences` | `{ preferences: {...} }` | Same shape. |

## Payload the backend sends (JSON)
```json
{ "title": "Your story is ready", "body": "Iya Bisi's Agege Bread: tap to review it.", "url": "/history?id=<savedContentId>", "tag": "story-ready" }
```
- `url` must be a path on the Nara site (the service worker ignores anything else).
- `tag` replaces an older notification with the same tag instead of stacking.

## When to send (each respects its preference)
| Event | Preference | Example |
|---|---|---|
| Generation completed | `story_ready` | "Your story is ready" |
| Publish succeeded / failed | `publish_result` | "Posted to Instagram" / "Couldn't post to X. Tap to retry." |
| Scheduled post needs approval, ~1h before due | `approval_due` | "Approve your 6pm post" |
| Pack ends in 2 days | `pack_expiring` | "Your pack ends on Friday" |
| 2 credits left | `credits_low` | "2 credits left" |

## Housekeeping
- If sending returns 404 or 410, delete that subscription (the device unsubscribed).
- Delete a user's subscriptions on logout-all, password reset and account deletion.
- Never put private content beyond a short preview in the payload; it shows on lock screens.
