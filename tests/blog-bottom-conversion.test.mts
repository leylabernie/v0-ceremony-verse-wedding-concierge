import assert from "node:assert/strict"
import { readdirSync } from "node:fs"
import { createRequire } from "node:module"
import path from "node:path"
import test from "node:test"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"

const load = createRequire(import.meta.url)
const BuyFromIndiaPage = load("../app/buy-indian-wedding-outfits-from-india/page").default

const RESORT_SLUGS = new Set([
  "cancun-indian-wedding-hidden-fees-av-decor-vendor-passes",
  "hard-rock-cancun-vs-generations-riviera-maya-gujarati-wedding",
  "hidden-resort-fees-4-day-indian-wedding-cancun",
  "honeymoon-after-destination-wedding-stay-or-switch-resorts",
  "how-to-plan-gujarati-hindu-destination-wedding-mexico",
  "indian-destination-wedding-mexico-complete-guide",
  "indian-destination-wedding-mexico-cost-breakdown",
  "indian-destination-wedding-puerto-vallarta",
  "indian-destination-wedding-resort-proposal-traps",
  "indian-wedding-catering-mexico-all-inclusive-resorts",
  "jain-satvik-indian-wedding-food-mexico-resorts-checklist",
  "mexico-or-punta-cana-indian-destination-wedding",
  "punta-cana-vs-cancun-indian-destination-wedding",
  "room-to-mandap-wedding-guest-route",
  "south-asian-destination-wedding-guide",
])

function collectBlogPages(dir: string): string[] {
  const entries = readdirSync(dir, { withFileTypes: true })
  const results: string[] = []
  for (const entry of entries) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) results.push(...collectBlogPages(full))
    else if (entry.isFile() && entry.name === "page.tsx") results.push(full)
  }
  return results.sort()
}

test("every blog article ends with a problem-matched conversion box", async () => {
  const blogRoot = path.join(process.cwd(), "app", "blog")
  const pages = collectBlogPages(blogRoot)
  let checked = 0

  for (const fullPath of pages) {
    const rel = path.relative(blogRoot, path.dirname(fullPath)).replace(/\\/g, "/")
    if (!rel || rel === "author/mini") continue
    checked++

    const mod = await import(path.resolve(fullPath))
    const Component = mod.default?.default ?? mod.default
    const html = renderToStaticMarkup(React.createElement(Component))

    const expectedVariant = RESORT_SLUGS.has(rel) ? "resort" : "sourcing"
    const boxes = [...html.matchAll(/data-blog-conversion-box="([^"]+)"/g)]
    assert.equal(boxes.length, 1, `${rel} must render exactly 1 BlogBottomConversionBox`)
    assert.equal(boxes[0][1], expectedVariant, `${rel} must use variant="${expectedVariant}"`)

    if (expectedVariant === "resort") {
      assert.match(html, /Already have 1–2 resort proposals\? Let Mini audit hidden attrition &amp; vendor fees before you sign/)
      assert.match(html, /href="\/pricing\/?#feasibility-plan"/)
    } else {
      assert.match(html, /Skip overpriced US boutiques—shop live in India with written sizing &amp; shipping support/)
      assert.match(html, /\$150 Groom Outfit Sourcing/)
      assert.match(html, /\$200 Bridal Lehenga Sourcing/)
      assert.match(html, /href="\/pricing\/?#india-sourcing"/)
    }
  }

  assert.equal(checked, 36, "Expected to audit all 36 blog articles")
})

test("buy-indian-wedding-outfits-from-india/ includes matching sourcing headline", () => {
  const html = renderToStaticMarkup(React.createElement(BuyFromIndiaPage))
  assert.match(
    html,
    /Skip overpriced US boutiques—shop live in India with written sizing &amp; shipping support/,
  )
})
