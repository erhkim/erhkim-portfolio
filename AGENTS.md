# Cloudflare Workers

STOP. Your knowledge of Cloudflare Workers APIs and limits may be outdated. Always retrieve current documentation before any Workers, KV, R2, D1, Durable Objects, Queues, Vectorize, AI, or Agents SDK task.

## Docs

- https://developers.cloudflare.com/workers/
- MCP: `https://docs.mcp.cloudflare.com/mcp`

For all limits and quotas, retrieve from the product's `/platform/limits/` page. eg. `/workers/platform/limits`

## Commands

Use the project-local Cloudflare CLI (`cf`) and [cloudflare.config.ts](cloudflare.config.ts). Astro builds the static site into `dist/`. Pass that directory explicitly to avoid framework auto-configuration.

| Command | Purpose |
|---------|---------|
| `pnpm dev` | Local Astro development |
| `pnpm preview:cf` | Validate Cloudflare packaging and serve the static build with Astro |
| `pnpm check` | Lint, type-check, build and dry-run deployment |
| `pnpm run deploy` | Build and publish to Cloudflare when authorized |

The static site has no runtime bindings. If introducing Worker code, review the [Cloudflare CLI docs](https://developers.cloudflare.com/cf/) and revisit the assets-only deployment commands before publishing.

## Node.js Compatibility

https://developers.cloudflare.com/workers/runtime-apis/nodejs/

## Errors

- **Error 1102** (CPU/Memory exceeded): Retrieve limits from `/workers/platform/limits/`
- **All errors**: https://developers.cloudflare.com/workers/observability/errors/

## Product Docs

Retrieve API references and limits from:
`/kv/` · `/r2/` · `/d1/` · `/durable-objects/` · `/queues/` · `/vectorize/` · `/workers-ai/` · `/agents/`

## Best Practices (conditional)

If the application uses Durable Objects or Workflows, refer to the relevant best practices:

- Durable Objects: https://developers.cloudflare.com/durable-objects/best-practices/rules-of-durable-objects/
- Workflows: https://developers.cloudflare.com/workflows/build/rules-of-workflows/

## React

- Apply framework-independent guidance from `vercel-react-best-practices`.
- Ignore Next.js-specific APIs and conventions.
- Prefer Astro for static content and React islands for interactivity.
- Minimize client-side hydration and JavaScript.
- Use shadcn/ui with UI SDK for interface components.
