# Parmeshar’s operating guide

## Where website enquiries arrive

The public [Netlify site](https://zyreon.netlify.app/) offers email contact. Check **zyreonsupport@gmail.com** for enquiries. A visitor must send the email in their mail app. Opening the draft, taking the one-question diagnostic or using the fictional demo creates no CRM record. The public site has no founder login or database connection.

The separate protected platform has a different intake flow. A completed, saved diagnostic on that platform creates a lead. In the founder workspace, choose **Today → New leads → View enquiry** or search **CRM** for the brand or email address. Only use fictional data in the development environment.

## First login

1. Open the [protected preview](https://zyreon-platform-git-codex-client-platform-parmeshar.vercel.app/login). Vercel may ask you to sign in to the team that owns the project. That gate is separate from the Zyreon account.
2. Choose **Create an account** and then **Continue with Google** with the founder inbox configured privately in Vercel. Alternatively create an email and password account and finish Clerk’s verification. Use **Sign in** on subsequent visits.
3. Open **Open workspace** if the modal returns you to the login screen. The server checks the verified primary address and sends the founder from /app to /admin. There is no admin password to share or role to choose.
4. If you see **Waiting for an invitation**, check the signed-in address, sign out and choose the correct Google account. Avoid using the support address for the founder role. For a forgotten password use Clerk’s recovery flow. A member cannot promote themselves.
5. After confirming the correct user in the Clerk dashboard, pin the immutable Clerk user ID in ZYREON_ADMIN_ID in that environment and redeploy. This value takes precedence over email. Enable MFA in Clerk and Vercel. Development accounts do not carry over to a separate production instance.

## Where to find things

The [client demo](https://zyreon-platform-git-codex-client-platform-parmeshar.vercel.app/demo?view=client) starts on Overview. The [founder demo](https://zyreon-platform-git-codex-client-platform-parmeshar.vercel.app/demo) starts on Today. Both reset on reload.

- Click an inbox row to open the relevant work. The card at the top opens pending reviews. Only filters with matching records appear.
- On desktop, use **Find a section** or press Cmd/Ctrl K. Press Enter to open the first result. On mobile, use **Workspace section**.
- Look under **Resources** for meetings and the pipeline, **Account** for billing and the team, and **Operations** for the founder’s outbox, services, templates and jobs.
- In Calendar, choose a day to see its schedule and select an entry to open it. Use **Show all** to remove the date filter or **List** to see every date.

## Rehearse in two minutes

Open [the demo](https://zyreon-platform-git-codex-client-platform-parmeshar.vercel.app/demo). All names and data there are fictional. Choose **Review queue**, read the post and click **Share for approval**. Use **View as client**, then **Approvals**. Highlight text, leave a comment and approve or request a rewrite. In **Billing**, simulate payment. Switch back, open **Studio** and choose an IST time for an approved post. **Jobs** can run the mock publication once it is due. Reload to reset. Demo actions cannot change server records.

### Walk through a sale

1. Reload the demo. Open **CRM → View details** under Indigo Kite. Choose **Prepare proposal**. Open **+ Create organisation** and save the prefilled name.
2. In **Proposals → + Create draft**, enter the scope and a fictional fee. Keep the prefilled buyer email. Choose **Save for review**, check the scope and choose **Share for approval**.
3. Select **View as buyer**, accept the proposal, simulate payment, then choose **Activate workspace**. Answer the five onboarding questions. Switch back to the founder and check the Won stage in CRM. These role switches and simulated payments exist only in the demo.
4. For a stored test, submit a fictional [diagnostic](https://zyreon-platform-git-codex-client-platform-parmeshar.vercel.app/diagnostic) in this preview. Keep the private link, refresh the signed-in admin page, open CRM and find the brand. The demo and stored records are separate.

## Run a client engagement

| Moment | Your next action | What the client sees |
| --- | --- | --- |
| Morning | Start at Today. Click a count to filter, then open the item. Switch organisations from the header. | Home lists open decisions, meetings and reports for their workspace. |
| Enquiry | In Calls offer a half-hour slot in IST. In CRM read the diagnostic. Edit an explanation and choose Share on private report. Set the next follow-up date, then Prepare proposal. | A private seven-day result with available calls. A booked time is reserved in the app. Use the calendar file to add it to an external calendar. |
| Scope | Create or choose an organisation, then draft scope and price in Proposals. Enter tax only when applicable. Share for approval, then give the buyer the login URL privately. | The verified buyer can accept. Acceptance creates an unpaid invoice. Other prospects cannot see the proposal. |
| Activation | With Razorpay test keys, create a test order in Billing. Verified capture marks the linked lead Won. Without checkout, use Team to issue an Owner invitation for an authorised test account. Copy the link immediately. | The verified buyer can activate an unowned workspace from the paid invoice. Alternatively sign in through a single-use seven-day invitation. Vercel preview access is required first. |
| Discovery | Review Onboarding and Files. Write a brief in Brand hub covering audience, positioning, pillars, voice and evidence. Put restricted phrases on a line beginning with “Avoid” followed by a colon. | Five questions, reference uploads, then a brief for feedback. |
| Delivery | Move Project from Listen through Clarify and Create. Set tasks and dates. Capture the monthly goal in Studio. Draft once the brief is approved. Review flagged numbers and claims before sharing. | Only released drafts appear for review. Request changes requires a comment. Approved content can be exported. |
| Distribution | Use Studio or Calendar to schedule a simulated publication. Export the approved copy to publish manually after explicit sign-off. | A visible mock label distinguishes the simulation from actual distribution. |
| Month end | Move to Transform. In Reports enter the date, source, previous and current values. Draft a short interpretation and the next experiment. Check the sources, release and obtain approval. | The latest approved report appears on Home. |
| Operations | Keep client prospects in Pipeline, separate from the agency CRM. Record messages and meetings inside the workspace. Check Jobs, AI usage and Audit log. | Shared notes, next dates and messages. No external email or social notification is sent. |

### Daily checks

- **Today → Follow-ups** lists open CRM leads and client contacts due in India today or earlier. Update the next date on the individual card. For a meeting, use Meetings to save notes or download the calendar entry.
- **Studio → Plan, research or repurpose** uses an approved brief. For outreach and research, add Pipeline notes and an HTTPS source first. For a new channel, pick an approved piece and repeat for each channel. Check each draft yourself.
- **Templates → Run template checks** runs fictional examples locally. **AI usage** shows actual logged runs. No paid model is enabled here.
- **Outbox** lets you check the recipient, event and text before simulating delivery. A simulation does not contact anyone. Invitations are copied separately.
- **Team → Revoke access** withdraws access. **Privacy** lets you review requests and set a lead review period. Complete any required action before recording a resolution. Closing a request does not delete the underlying records.

On mobile, use the Workspace section selector. On desktop, use the left navigation. The public Cmd/Ctrl K menu includes workspace login. Save drafts before switching sections. Refresh to pick up someone else’s changes.

## Access boundaries

A buyer gets the proposal and invoice addressed to them. An owner gets shared work, billing, settings and member invites. Member links confer approval rights, so invite only authorised reviewers. Collaborators can draft for assigned organisations. Only the founder can release drafts, issue owner or collaborator invites and see the agency CRM, jobs and usage. Do not use the development instance for confidential live work.
