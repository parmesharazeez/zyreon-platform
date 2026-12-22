# Decisions
- The supplied directory was an empty Git repository. Fetched the matching public GitHub project, confirmed a successful Vercel check on main and branched from that history.
- Retain Next.js, strict TypeScript, the existing public brand system and Clerk identity. A second auth provider would create two identities per person. Use Supabase-compatible PostgreSQL through a separate restricted connection, keeping the legacy Prisma schema independent.
- Keep unconfigured previews usable through an explicitly fictional browser sandbox. No browser-selected role can authorise server access. Avoid local disk persistence in serverless deployments.
- Explain diagnostic priority from the visitor’s own constraint. Avoid pretending this is a measured growth percentile. No automatic outbound messages or real charges.
