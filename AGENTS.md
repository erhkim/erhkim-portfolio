# Agents

Before you add Workers runtime code, KV, R2, D1, Durable Objects, Queues, Vectorize, Workers AI, or the Agents SDK, read the current docs. Limits are on that product's `/platform/limits/` page.

https://developers.cloudflare.com/workers/

This site publishes static files and has no Worker bindings. Adding a Worker entrypoint changes the assets deploy in `cloudflare.config.ts`.

`pnpm lint` runs ESLint, then every file in `scripts/checks/`. The check's error names the fix.

| Rule | Check |
| --- | --- |
| Deploy static assets with `cf deploy dist` | `scripts/checks/deploy.mjs` |

## React

Use Astro for pages and React for islands. Hydrate only what needs the browser. Build UI with shadcn/ui and UI SDK. When you apply `vercel-react-best-practices`, ignore Next.js APIs.
