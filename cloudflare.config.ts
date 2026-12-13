import { defineConfig } from "cf/config"

export default defineConfig({
  worker: {
    name: "erhkim-portfolio",
    compatibilityDate: "2026-12-13",
    assets: { notFoundHandling: "404-page" },
  },
})
