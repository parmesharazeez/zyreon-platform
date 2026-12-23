# HTTP surface

JSON writes from browsers require matching Origin and Host. Application errors use an error string in JSON. Internal errors omit request bodies. Read pages resolve the session on the server.

| Route | Behaviour |
| --- | --- |
| POST /api/assessment | Submit the three-step diagnostic answers and explicit consent. Creates a lead, consent, response, report and notification together. Returns a private link when database storage is enabled. |
| GET /diagnostic/result/[token] | Looks up a SHA-256 digest under an expiry-limited policy. No email is shown. |
| POST /api/platform | Accepts an action from src/lib/platform/workflow.ts. Pass org and op plus kind and fields for creation or id and revision for changes. Refresh after writes. Paid and order effects require trusted server context. |
| POST /api/platform with op redeem | Validates a single-use invite token under the signed-in email. |
| GET /api/platform/files/[id] | Rechecks session, signature, time and row policy. Serves an attachment with no-store. |
| POST /api/webhooks/razorpay | Requires the raw signed test payment.captured event, event ID, known order and matching INR amount. Duplicate captures are acknowledged without a second payment. |
| GET /api/platform/jobs | Cron bearer secret required. Checks up to 25 due mock publications. Retry failures up to three attempts, then use Jobs. |
| POST /api/assessment/book | Send the private result token and available slot id. Replaying a reservation returns its original IST time. Competing claims fail. |
| POST /api/platform with op activate | Submit the invoice id while signed in as its verified buyer. Requires a matching payment and an unclaimed workspace. |
| POST /api/platform/dispatch | Founder only. Supply org, id, revision, channel, email and live. Rechecks the target and recipients. Simulations record an audit entry. Check the provider before retrying an uncertain outcome. |
| POST /api/webhooks/leads | Requires a signed JSON object containing a unique UUID id and consented diagnostic answers. Replayed IDs return duplicate. No private report link is issued. |

Webhook signatures for lead intake and outbound events use X-Zyreon-Timestamp in Unix seconds and X-Zyreon-Signature as lowercase hex HMAC-SHA256 of the timestamp, a dot and the exact raw body. Lead timestamps must be within five minutes. Apply the same freshness check to outbound events and deduplicate by Idempotency-Key.
