# HTTP surface

JSON writes from browsers require matching Origin and Host. Application errors use an error string in JSON. Internal errors omit request bodies. Read pages resolve the session on the server.

| Route | Behaviour |
| --- | --- |
| POST /api/assessment | Submit the seven-step answers and explicit consent. Creates a lead, consent, response, report and notification together. Returns a private link when database storage is enabled. |
| GET /diagnostic/result/[token] | Looks up a SHA-256 digest under an expiry-limited policy. No email is shown. |
| POST /api/platform | Accepts an action from src/lib/platform/workflow.ts. Pass org and op plus kind and fields for creation or id and revision for changes. Refresh after writes. Paid and order effects require trusted server context. |
| POST /api/platform with op redeem | Validates a single-use invite token under the signed-in email. |
| GET /api/platform/files/[id] | Rechecks session, signature, time and row policy. Serves an attachment with no-store. |
| POST /api/webhooks/razorpay | Requires the raw signed test payment.captured event, event ID, known order and matching INR amount. Duplicate captures are acknowledged without a second payment. |
| GET /api/platform/jobs | Cron bearer secret required. Checks up to 25 due mock publications. Retry failures up to three attempts, then use Jobs. |
