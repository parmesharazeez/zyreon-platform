# Zyreon

Agency site and client workspace in Next.js, React, strict TypeScript, Clerk and PostgreSQL. The older learning routes retain their own Prisma schema.

- [Implementation plan](docs/plan.md) and [progress](docs/progress.md)
- [Founder guide](docs/admin-guide.md) and [fictional walkthrough](https://zyreon-platform-git-codex-client-platform-parmeshar.vercel.app/demo)
- [Design](docs/design-system.md), [architecture](docs/architecture.md) and [decisions](docs/decisions.md)
- [API](docs/api.md), [integrations](docs/integrations.md), [security](docs/security.md) and [deployment](docs/deployment.md)

## Develop

Use Node 26 and npm. Configure .env.local using .env.example and the deployment guide. Use a development Clerk instance. Apply the migrations to an isolated database for persistent features. The /demo route uses in-memory fictional records from src/lib/platform/demo.ts. No real client data belongs there.

```sh
npm ci --ignore-scripts
npx prisma generate
npm run dev
```

## Verify

```sh
npm run typecheck
npm run lint
npm test
npm audit
npm run build
npx playwright install chromium
npm start -- -p 3219
```

From a second terminal run `npm run e2e`. Set TEST_INTAKE=1 only for localhost with isolated preview storage. It saves a fictional diagnostic. After that, run `TEST_PREVIEW_DB=1 node --env-file=.env.local --import tsx --test tests/*.test.ts` against that preview database to exercise the full transaction including invitation, approval and payment replay. The transaction rolls back. Never use production for fixture tests.
