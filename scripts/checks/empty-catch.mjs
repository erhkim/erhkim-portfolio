import { readFileSync, readdirSync, statSync } from "node:fs"
import { join } from "node:path"

const roots = ["src"]
const files = []

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) walk(path)
    else if (/\.(astro|js|mjs|ts|tsx)$/.test(name)) files.push(path)
  }
}

for (const root of roots) walk(root)

const catchStart = /\bcatch\s*(?:\([^)]*\))?\s*\{/g
let failed = false

for (const path of files) {
  const source = readFileSync(path, "utf8")
  for (const match of source.matchAll(catchStart)) {
    const bodyStart = match.index + match[0].length
    let depth = 1
    let cursor = bodyStart
    while (cursor < source.length && depth > 0) {
      const char = source[cursor]
      if (char === "{") depth += 1
      else if (char === "}") depth -= 1
      cursor += 1
    }
    const body = source.slice(bodyStart, cursor - 1)
    const code = body
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/\/\/.*$/gm, "")
      .trim()
    if (code.length > 0) continue
    const line = source.slice(0, match.index).split("\n").length
    console.error(
      `${path}:${line} This catch swallows every failure. Handle the specific error, or rethrow it.`
    )
    failed = true
  }
}

if (failed) process.exit(1)
