# erhkim.com

My personal portfolio, built with Astro, React, Tailwind CSS, and shadcn/ui using UI SDK. The site builds to static files for Cloudflare Workers Static Assets.

Edit [home.mdx](src/content/home.mdx) to update the introduction and project table. Astro renders the MDX at build time and Tailwind Typography styles the resulting HTML.

## Local development

Use Node.js 26.15.0 and pnpm 12.29.0 to match the build environment.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Site metadata lives in [src/config.ts](src/config.ts). The [base layout](src/layouts/main.astro) handles page titles, social metadata, keyboard navigation, and the initial color theme.

## Writing notes

Create a Markdown or MDX file in `src/content/notes/`. For example, `my-note.mdx` becomes `/notes/my-note/`. Only the title and date are required. Use a date like `2026-12-13` and start the body with prose or a level-two heading. The layout supplies the title.

Run `pnpm dev` to preview your notes at `/notes/`. Every note is published on the next deployment. Dates control ordering only.

The homepage shows up to three recent notes and links to the full archive. With no published notes, the production homepage hides the section.

## Optional coding agent setup

After cloning, run `pnpm skills:install` to restore the project skills into `.agents/skills/`. The command downloads the revisions recorded in [skills-lock.json](skills-lock.json) for shadcn, UI SDK, React best practices, Cloudflare, frameworks on Cloudflare, Workers best practices, and the Cloudflare CLI. Run it again after pulling lockfile changes.

[.codex/config.toml](.codex/config.toml) configures the Astro documentation MCP server for Codex. Review the configuration and skills before trusting the project. Neither is required to build or run the site.

## Checks and previews

| Command | What it does |
| --- | --- |
| `pnpm lint` | Run ESLint |
| `pnpm build:ci` | Run ESLint, check Astro types, and build the static site in `dist/` |
| `pnpm check` | Run the CI checks and a Cloudflare deployment dry run |
| `pnpm check:quality` | Build and test the homepage in Chrome, including keyboard navigation, theme persistence, and Lighthouse |
| `pnpm preview:cf` | Build, dry-run Cloudflare packaging, then serve locally with Astro |

The browser checks require Google Chrome. Set `CHROME_PATH` to a compatible browser executable if Chrome is installed outside its usual location. The minimum Lighthouse scores are 90 for performance and 100 for accessibility.

## Deploy from GitHub with Cloudflare Workers Builds

1. In the Cloudflare dashboard, open **Workers & Pages → Create application → GitHub**. For an existing Worker, open **Settings → Builds → Connect** instead.
2. Grant the Cloudflare GitHub app access to `erhkim/erhkim-portfolio` and select the repository.
3. Enter the settings below. Select **Save and Deploy** when ready to publish. Subsequent pushes to `main` deploy automatically after the build passes.

| Setting | Value |
| --- | --- |
| Worker name | `erhkim-portfolio` (must match [cloudflare.config.ts](cloudflare.config.ts)) |
| Production branch | `main` |
| Root directory | Repository root |
| Build command | `pnpm build:ci` |
| Deploy command | `pnpm exec cf deploy dist` |
| Preview command (optional) | `pnpm exec cf previews deploy dist` |

The [Workers Builds environment](https://developers.cloudflare.com/workers/ci-cd/builds/build-image/) reads Node.js from [.node-version](.node-version) and pnpm from the `packageManager` field in [package.json](package.json). Leave `NODE_VERSION` and `PNPM_VERSION` unset to use these pins.

The build command generates `dist/` once. The Cloudflare CLI publishes that directory as static assets. Keep the explicit `dist` argument in both commands. Enable [preview builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) if you want separate previews for branches other than `main`. Treat preview URLs as public unless you configure access controls.

## Manual deployment

Authenticate with `pnpm exec cf auth login` and verify the intended Cloudflare account. Run `pnpm run deploy` to build and publish. If you fork this project, update the Worker name in [cloudflare.config.ts](cloudflare.config.ts) and the site URL in [src/config.ts](src/config.ts) first.
