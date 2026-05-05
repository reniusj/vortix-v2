# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains the Vortix landing page — a clone of vortexdeployer.com renamed to Vortix, with additional X (Twitter) link.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5 (api-server artifact)
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Artifacts

### Vortix (`artifacts/vortix`) — Preview at `/`
Landing page clone of vortexdeployer.com, renamed to Vortix.
- Dark theme (#06070B background, #8761FF accent purple)
- Full animated sections: Hero (typewriter), Stats, Launch Modes, Works With, Features, FAQ (accordion), CTA, Footer
- X/Twitter link in header: https://x.com/VortixDeployer
- Vercel-ready: `vercel.json` with static SPA config, `dist/` output dir
- All images loaded from vortexdeployer.com CDN

### API Server (`artifacts/api-server`) — Preview at `/api`
Express 5 backend with health check endpoint.

### Canvas (`artifacts/mockup-sandbox`) — Preview at `/__mockup`
Mockup sandbox for UI prototyping.

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/vortix run build` — build Vortix to dist/

## Vercel Deployment (Vortix)

The `artifacts/vortix/vercel.json` is configured for static SPA deployment:
- Build: `npm run build` → Vite static build
- Output: `dist/`
- SPA rewrites: all routes → `/index.html`
- No SSR, no Cloudflare Workers, no server functions

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
