import { readFileSync, readdirSync, statSync } from "node:fs"
import { join } from "node:path"

const allowed = new Set(["src/components/ListingTable.tsx"])
const banned = new Set(["Table", "TableHead", "TableCell"])
const files = []

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) walk(path)
    else if (/\.(astro|ts|tsx)$/.test(name)) files.push(path)
  }
}

walk("src")

const importRe =
  /import\s+(?:type\s+)?\{([\s\S]*?)\}\s+from\s+["']([^"']+)["']/g

function isTableModule(specifier) {
  return (
    specifier === "@/components/ui/table" ||
    specifier.endsWith("/components/ui/table") ||
    specifier.endsWith("/ui/table")
  )
}

let failed = false

for (const path of files) {
  if (allowed.has(path)) continue
  const source = readFileSync(path, "utf8")
  for (const match of source.matchAll(importRe)) {
    const specifier = match[2]
    if (!isTableModule(specifier)) continue
    const names = match[1]
      .split(",")
      .map((part) => part.trim())
      .filter(Boolean)
      .map((part) =>
        part
          .replace(/^type\s+/, "")
          .split(/\s+as\s+/)[0]
          .trim()
      )
    const hits = names.filter((name) => banned.has(name))
    if (hits.length === 0) continue
    const line = source.slice(0, match.index).split("\n").length
    console.error(
      `${path}:${line} ${hits.join(", ")} from "${specifier}" styles a table on its own. Use ListingTable, ListingHead, and ListingCell from @/components/ListingTable.`
    )
    failed = true
  }
}

if (failed) process.exit(1)
