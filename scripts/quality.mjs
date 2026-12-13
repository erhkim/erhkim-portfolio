import assert from "node:assert/strict"
import { preview } from "astro"
import lighthouse from "lighthouse"
import puppeteer from "puppeteer-core"

const server = await preview({ server: { host: "127.0.0.1" } })
const url = `http://127.0.0.1:${server.port}/`
let browser
try {
  browser = await puppeteer.launch(
    process.env.CHROME_PATH
      ? { executablePath: process.env.CHROME_PATH }
      : { channel: "chrome" }
  )
  const page = await browser.newPage()
  await page.emulateMediaFeatures([
    { name: "prefers-color-scheme", value: "dark" },
  ])
  await page.goto(url, { waitUntil: "networkidle0" })
  assert.ok(await page.$("html.dark"), "Expected system dark theme")
  assert.ok(
    await page.evaluate(() => {
      const heading = document.querySelector("main h1")
      return (
        heading &&
        getComputedStyle(heading).color ===
          getComputedStyle(document.body).color
      )
    }),
    "Dark mode headings should use the site foreground color"
  )
  await page.keyboard.press("Tab")
  await page.keyboard.press("Enter")
  await page.waitForSelector("main:focus", { timeout: 3000 })
  await page.click('[aria-label="Toggle color theme"]')
  await page.waitForSelector("html:not(.dark)", { timeout: 3000 })
  await page.reload()
  assert.ok(await page.$("html:not(.dark)"), "Expected saved light theme")

  const minimum = { performance: 90, accessibility: 100 }
  const { lhr } = await lighthouse(url, {
    port: Number(new URL(browser.wsEndpoint()).port),
    onlyCategories: Object.keys(minimum),
  })
  if (lhr.runtimeError) throw new Error(lhr.runtimeError.message)
  for (const [id, threshold] of Object.entries(minimum)) {
    const category = lhr.categories[id]
    const score = Math.round(category.score * 100)
    console.log(`${id}: ${score}/100 (minimum ${threshold})`)
    if (score < threshold) {
      process.exitCode = 1
      for (const ref of category.auditRefs) {
        const audit = lhr.audits[ref.id]
        if (ref.weight && audit.score !== null && audit.score < 1)
          console.error(audit.title, audit.displayValue ?? "")
      }
    }
  }
} finally {
  await browser?.close()
  await server.stop()
}
