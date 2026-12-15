import { existsSync, readFileSync } from "node:fs"

const pkg = JSON.parse(readFileSync("package.json", "utf8"))
const errors = []

for (const name of ["wrangler.toml", "wrangler.json", "wrangler.jsonc"]) {
  if (!existsSync(name)) continue
  errors.push(
    `${name}: deploy static assets with \`cf deploy dist\` from cloudflare.config.ts. Do not add Wrangler config.`
  )
}

for (const field of [
  "dependencies",
  "devDependencies",
  "optionalDependencies",
]) {
  if (!pkg[field]?.wrangler) continue
  errors.push(
    `package.json ${field}.wrangler: deploy static assets with \`cf deploy dist\` from cloudflare.config.ts. Do not depend on Wrangler.`
  )
}

for (const name of ["deploy", "check", "preview:cf"]) {
  const script = pkg.scripts?.[name] ?? ""
  if (script.includes("cf deploy dist")) continue
  errors.push(
    `package.json scripts.${name}: publish or dry-run static assets with \`cf deploy dist\`. Do not call Wrangler, and do not omit dist.`
  )
}

for (const [name, script] of Object.entries(pkg.scripts ?? {})) {
  if (/\bwrangler\b/.test(script)) {
    errors.push(
      `package.json scripts.${name}: call \`cf deploy dist\`, not Wrangler. Config lives in cloudflare.config.ts.`
    )
  }
  if (
    /\bcf\s+deploy\b/.test(script) &&
    !/\bcf\s+deploy\s+dist\b/.test(script)
  ) {
    errors.push(
      `package.json scripts.${name}: pass the Astro output explicitly as \`cf deploy dist\`.`
    )
  }
}

if (errors.length > 0) {
  for (const error of errors) console.error(error)
  process.exit(1)
}
