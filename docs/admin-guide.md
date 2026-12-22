# Parmeshar’s operating guide

## First login

1. Open the [protected preview](https://zyreon-platform-git-codex-client-platform-parmeshar.vercel.app/login). Vercel may ask you to sign in to the team that owns the project. That gate is separate from the Zyreon account.
2. Choose **Create an account** and then **Continue with Google** with the founder inbox configured privately in Vercel. Alternatively create an email and password account and finish Clerk’s verification. Use **Sign in** on subsequent visits.
3. Open **Open workspace** if the modal returns you to the login screen. The server checks the verified primary address and sends the founder from /app to /admin. There is no admin password to share or role to choose.
4. If you see **Waiting for an invitation**, check the signed-in address, sign out and choose the correct Google account. Avoid using the support address for the founder role. For a forgotten password use Clerk’s recovery flow. A member cannot promote themselves.
5. After confirming the correct user in the Clerk dashboard, pin the immutable Clerk user ID in ZYREON_ADMIN_ID in that environment and redeploy. This value takes precedence over email. Enable MFA in Clerk and Vercel. Development accounts do not carry over to a separate production instance.

## Rehearse in two minutes

Open [the demo](https://zyreon-platform-git-codex-client-platform-parmeshar.vercel.app/demo). All names and data there are fictional. Choose **Review queue**, read the post and click **Share for approval**. Use **View as client**, then **Approvals**. Highlight text, leave a comment and approve or request a rewrite. In **Billing**, simulate payment. Switch back, open **Studio** and choose an IST time for an approved post. **Jobs** can run the mock publication once it is due. Reload to reset. Demo actions cannot change server records.

## Run a client engagement

| Moment | Your next action | What the client sees |
| --- | --- | --- |
| Morning | Start at Today. Click a count to filter, then open the item. Switch organisations from the header. | Home lists open decisions, meetings and reports for their workspace. |
| Enquiry | Review the consented diagnostic in CRM. Move the lead to Discovery, record a follow-up, then Prepare proposal. | A seven-day priority link and a request for a call by email. The call is unconfirmed until agreed. |
| Scope | Create or choose an organisation, then draft scope and price in Proposals. Enter tax only when applicable. Share for approval, then give the buyer the login URL privately. | The verified buyer can accept. Acceptance creates an unpaid invoice. Other prospects cannot see the proposal. |
| Activation | Confirm the test capture in Billing when configured. In Team create an Owner invitation for the agreed address. Copy the link immediately and share privately. Mark the CRM lead Won manually. | Open the invite on the same host, sign in with the matching email and accept. It is single-use and expires in seven days. |
| Discovery | Review Onboarding and Files. Write a brief in Brand hub covering audience, positioning, pillars, voice and evidence. Put restricted phrases on a line beginning with “Avoid” followed by a colon. | Five questions, reference uploads, then a brief for feedback. |
| Delivery | Move Project from Listen through Clarify and Create. Set tasks and dates. Capture the monthly goal in Studio. Draft once the brief is approved. Review flagged numbers and claims before sharing. | Only released drafts appear for review. Request changes requires a comment. Approved content can be exported. |
| Distribution | Use Studio or Calendar to schedule a simulated publication. Export the approved copy to publish manually after explicit sign-off. | A visible mock label distinguishes the simulation from actual distribution. |
| Month end | Move to Transform. In Reports enter the date, source, previous and current values. Draft a short interpretation and the next experiment. Check the sources, release and obtain approval. | The latest approved report appears on Home. |
| Operations | Keep client prospects in Pipeline, separate from the agency CRM. Record messages and meetings inside the workspace. Check Jobs, AI usage and Audit log. | Shared notes, next dates and messages. No external email or social notification is sent. |

On mobile, use the Workspace section selector. On desktop, use the left navigation. The public Cmd/Ctrl K menu includes workspace login. Save drafts before switching sections. Refresh to pick up someone else’s changes.

## Access boundaries

A buyer gets the proposal and invoice addressed to them. An owner gets shared work, billing, settings and member invites. Member links confer approval rights, so invite only authorised reviewers. Collaborators can draft for assigned organisations. Only the founder can release drafts, issue owner or collaborator invites and see the agency CRM, jobs and usage. Do not use the development instance for confidential live work.
