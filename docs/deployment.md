# Deployment

GitHub branch codex/client-platform builds the [protected Vercel preview](https://zyreon-platform-git-codex-client-platform-parmeshar.vercel.app/login). The linked Vercel project is parmeshar/zyreon-platform. Keep main for production. The Vercel team uses Hobby. Review [Vercel terms, section 4](https://vercel.com/legal/terms) and [Pro pricing](https://vercel.com/pricing) before commercial use. No upgrade has been purchased.

## Public Netlify site

The [public site](https://zyreon.netlify.app/) is a separate static export under the Netlify project [zyreon](https://app.netlify.com/projects/zyreon). The authenticated platform stays separate. The public entry points in `showcase/app` reuse the agency pages and render the client demo in the browser using fictional data. The public build needs no Clerk, Supabase or payment credentials.

Run `npm run build:public` from the repository root. Preview `showcase/out` on a static server. Verify the homepage, diagnostic, Gmail composer, client approval and all journal links. Check that /admin, /login, /app and the platform API are absent. Publish only the contents of `showcase/out` to the existing Netlify project. The current deployment is manual. Pushing to GitHub updates the Vercel preview separately.

## Protected platform configuration

1. Copy .env.example to .env.local for local work. Set the test Clerk keys and verified founder address privately. Pin the user ID once registered. The production environment needs a separate Clerk production instance and its domain configuration. The inherited keys are development keys. See [Clerk environments](https://clerk.com/docs/guides/development/managing-environments).
2. Two Supabase projects were provisioned in Mumbai. Both have migrations 001 through 003 and 20261223104057_access_and_intake.sql. For a fresh project run the SQL files in numerical order as the database owner. Create a distinct LOGIN NOINHERIT NOSUPERUSER NOBYPASSRLS role with a random password via a secure admin connection and grant it zyreon_runtime. Use that login with the [Supabase transaction pooler](https://supabase.com/docs/guides/database/connecting-to-postgres) and TLS for PLATFORM_DATABASE_URL. Keep local databases separate. PLATFORM_LOCAL=1 disables TLS only outside Vercel.
3. Generate independent high-entropy FILE_SIGNING_SECRET and CRON_SECRET values per environment. Both are configured on Vercel. A once-daily production cron is configured for 04:00 UTC. Preview scheduling uses manual Jobs. Cron only simulates publishing. See [Vercel cron security](https://vercel.com/docs/cron-jobs/manage-cron-jobs).
4. Keep OUTBOUND_ENABLED=0. Leave paid AI, webhook and payment settings blank until separately authorised for testing. Configure production secrets through Vercel settings, never through Git or chat. The public project must keep fork deployment protection enabled.
5. Run the checks in README. Use fictional leads and an isolated preview user. Test two different client identities, founder MFA, recovery, owner invite, denial, a signed download, payment retries and a data export. Do not distribute invitations to real clients on the development tenant.
6. Resolve the commercial hosting, privacy, production identity and outstanding provider gates before merging to main. Verify the production domain and logs afterwards. To roll back, promote the previous known-good build from Vercel Deployments. Keep the additive database schema intact.
