# erhkim.com

My personal portfolio, built with Astro, React, Tailwind CSS, and shadcn/ui using UI SDK. The site builds to static files for Cloudflare Workers Static Assets.

The shared layout, theme switcher, and quality checks are in place. The homepage still contains starter content.

## Local development

Use Node.js 22.23.4 or newer and pnpm 12.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Site metadata lives in [src/config.ts](src/config.ts). The [base layout](src/layouts/main.astro) handles page titles, social metadata, keyboard navigation, and the initial color theme.

## Optional coding agent setup

After cloning, run `pnpm skills:install` to restore the project skills into `.agents/skills/`. The command downloads the revisions recorded in [skills-lock.json](skills-lock.json) for shadcn, UI SDK, React best practices, Cloudflare, frameworks on Cloudflare, Workers best practices, and Wrangler. Run it again after pulling lockfile changes.

[.codex/config.toml](.codex/config.toml) configures the Astro documentation MCP server for Codex. Review the configuration and skills before trusting the project. Neither is required to build or run the site.

## Checks and previews

| Command | What it does |
| --- | --- |
| `pnpm lint` | Run ESLint |
| `pnpm check` | Check Astro types, build the site, and run a Wrangler deployment dry run |
| `pnpm check:quality` | Build and test the homepage in Chrome, including keyboard navigation, theme persistence, and Lighthouse |
| `pnpm preview:cf` | Build and serve the site locally with Wrangler |

The browser checks require Google Chrome. Set `CHROME_PATH` to a compatible browser executable if Chrome is installed outside its usual location. The minimum Lighthouse scores are 90 for performance and 100 for accessibility.

## Deployment

With Wrangler authenticated to the intended Cloudflare account, run `pnpm run deploy` to build and publish. If you fork this project, update the Worker name in [wrangler.jsonc](wrangler.jsonc) and the site URL in [src/config.ts](src/config.ts) first.
