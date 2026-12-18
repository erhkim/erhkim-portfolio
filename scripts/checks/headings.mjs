import { readFileSync, readdirSync, statSync } from "node:fs"
import { join } from "node:path"

const files = []

function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) walk(path)
    else if (/\.(astro|mdx|tsx)$/.test(name)) files.push(path)
  }
}

walk("src")

const tagRe = /<h([1-4])\b([^>]*)>/g
const classRe = /\bclass(?:Name)?\s*=\s*(?:"([^"]*)"|'([^']*)')/
const utilityRe =
  /(?:^|\s)(text-(?:xs|sm|base|lg|xl|[2-9]xl|\[[^\]]+\])|font-(?:sans|serif|mono|heading|thin|extralight|light|normal|medium|semibold|bold|extrabold|black)|tracking-(?:tighter|tight|normal|wide|wider|widest)|leading-\S+|m[trblxyse]?-\S+|p[trblxyse]?-\S+)/g

let failed = false

for (const path of files) {
  const source = readFileSync(path, "utf8")
  for (const match of source.matchAll(tagRe)) {
    const classMatch = match[2].match(classRe)
    const className = classMatch?.[1] ?? classMatch?.[2]
    if (!className) continue
    const utilities = [...className.matchAll(utilityRe)].map((hit) => hit[1])
    if (utilities.length === 0) continue
    const line = source.slice(0, match.index).split("\n").length
    console.error(
      `${path}:${line} <h${match[1]}> uses ${utilities.join(", ")}. Heading size, weight, tracking, and spacing live in src/styles/global.css. Remove them from the heading.`
    )
    failed = true
  }
}

if (failed) process.exit(1)
