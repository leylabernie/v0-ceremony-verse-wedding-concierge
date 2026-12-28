import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import test from "node:test"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"

const load = createRequire(import.meta.url)
const comparisonMod = load("../app/resorts/hard-rock-cancun-vs-generations-riviera-maya/page")
const ComparisonPage = comparisonMod.default
const comparisonMeta = comparisonMod.metadata
const ResortsHubPage = load("../app/resorts/page").default
const sitemap = load("../app/sitemap").default

test("comparison page emits canonical metadata and BreadcrumbList + Service + FAQPage JSON-LD", () => {
  assert.equal(
    comparisonMeta.alternates.canonical,
    "https://www.ceremonyverse.com/resorts/hard-rock-cancun-vs-generations-riviera-maya/",
  )

  const html = renderToStaticMarkup(React.createElement(ComparisonPage))
  const scripts = [
    ...html.matchAll(/<script id="([^"]+)" type="application\/ld\+json">([\s\S]*?)<\/script>/g),
  ].map((match) => ({ id: match[1], data: JSON.parse(match[2]) as { "@type": string } }))

  assert.deepEqual(
    scripts.map((s) => [s.id, s.data["@type"]]),
    [
      ["schema-breadcrumb", "BreadcrumbList"],
      ["schema-service", "Service"],
      ["schema-faq", "FAQPage"],
    ],
  )
})

test("comparison page renders all 8 required logistics factors, comparison table, and internal CTAs", () => {
  const html = renderToStaticMarkup(React.createElement(ComparisonPage))

  assert.match(html, /100–150 guest/)
  assert.match(html, /<table\b/)
  for (const factor of [
    /Airport transfers/i,
    /elder mobility/i,
    /Room-block terms/i,
    /Outside-vendor &amp; mandap rules/i,
    /Baraat routes/i,
    /Open-flame Havan policies/i,
    /Indoor rain backups/i,
    /Multi-day Indian catering/i,
  ]) {
    assert.match(html, factor)
  }

  for (const href of [
    "/planning-tools/budget-tracker",
    "/planning-tools/strategy-matcher",
    "/pricing",
  ]) {
    assert.ok(html.includes(href), `missing internal link to ${href}`)
  }
})

test("comparison page follows family-wedding disclosure rules and avoids disallowed surname", () => {
  const src = readFileSync(
    new URL("../app/resorts/hard-rock-cancun-vs-generations-riviera-maya/page.tsx", import.meta.url),
    "utf8",
  )
  assert.match(src, /2019/)
  assert.match(src, /February 2023/)
  assert.match(src, /not client weddings or testimonials/i)
  assert.match(src, /FST ST15578/)
  assert.match(src, /2090937-50/)
  assert.match(src, /603189022/)
  assert.doesNotMatch(src, /\bShah\b/)
})

test("new comparison page is listed in sitemap.ts and linked from /resorts/", () => {
  const entries = sitemap() as Array<{ url: string }>
  assert.ok(
    entries.some(
      (entry) =>
        entry.url === "https://www.ceremonyverse.com/resorts/hard-rock-cancun-vs-generations-riviera-maya/",
    ),
  )

  const resortsHtml = renderToStaticMarkup(React.createElement(ResortsHubPage))
  assert.ok(
    resortsHtml.includes("/resorts/hard-rock-cancun-vs-generations-riviera-maya"),
    "/resorts/ must link to the new comparison page",
  )
})
