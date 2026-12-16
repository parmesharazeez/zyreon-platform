# Zyreon

Zyreon is a brand marketing and growth agency. This repository contains its web platform, built with Next.js and TypeScript.

## Stack

- Next.js 16 and React 19
- TypeScript and Tailwind CSS 4
- Prisma for data access
- Clerk for authentication
- Framer Motion and Three.js for motion and 3D

## Run locally

```sh
npm install
npm run dev
```

Open http://localhost:3000. Environment variables for Clerk, Prisma and any AI services are required for the full experience; see the project configuration for the expected names. Never commit real secrets.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run lint` | Run ESLint |
| `npm run build` | Generate the Prisma client and build for production |
| `npm start` | Serve the production build |

## Status

Actively being built. Screenshots, architecture notes and a public roadmap are next.
