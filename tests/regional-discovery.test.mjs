import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import test from "node:test"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { DestinationLandingPage } from "../components/destination-landing-page.tsx"
import { destinationPages } from "../lib/destination-pages.ts"

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8")
const comparisonArticle = read("../app/blog/mexico-or-punta-cana-indian-destination-wedding/page.tsx")
const sitemap = read("../app/sitemap.ts")
const destinationsHub = read("../app/destinations/page.tsx")
const gujaratiMexicoLanding = read("../app/gujarati-destination-wedding-mexico/page.tsx")
const jamaicaLayout = read("../app/destinations/jamaica-indian-wedding/layout.tsx")

test("the indexed Mexico comparison article gives Los Cabos a descriptive contextual discovery path", () => {
  assert.match(comparisonArticle, /href="\/destinations\/los-cabos-indian-wedding\/"/)
  assert.match(comparisonArticle, />Los Cabos<\/Link>/)
  assert.match(comparisonArticle, /modifiedTime: lastModified/)
  assert.match(comparisonArticle, /dateModified: lastModified/)
  assert.match(comparisonArticle, /Updated August 21, 2026/)
})

test("the sitemap marks only the materially updated comparison article with its update timestamp", () => {
  assert.match(
    sitemap,
    /path: "\/blog\/mexico-or-punta-cana-indian-destination-wedding\/", changeFrequency: "monthly", priority: 0\.8, lastModified: new Date\("2026-08-21T10:37:00-04:00"\)/,
  )
  assert.match(sitemap, /path: "\/destinations\/riviera-maya-indian-wedding\/", changeFrequency: "monthly", priority: 0\.9/)
  assert.match(sitemap, /path: "\/destinations\/los-cabos-indian-wedding\/", changeFrequency: "monthly", priority: 0\.9/)
})

test("the Mexico discovery path links the destination hub and Gujarati landing to regional comparison guides", () => {
  assert.match(destinationsHub, /\["Gujarati wedding in Mexico", "\/gujarati-destination-wedding-mexico\//)
  assert.match(gujaratiMexicoLanding, /Gujarati Destination Wedding Planning in Mexico/)
  assert.match(gujaratiMexicoLanding, /\/destinations\/cancun-indian-wedding\//)
  assert.match(gujaratiMexicoLanding, /\/destinations\/riviera-maya-indian-wedding\//)
  assert.match(gujaratiMexicoLanding, /\/destinations\/los-cabos-indian-wedding\//)
})

test("the Cancún destination guide links to its new Jain catering checklist section", () => {
  const cancunHtml = renderToStaticMarkup(React.createElement(DestinationLandingPage, { data: destinationPages.cancun }))
  const puntaCanaHtml = renderToStaticMarkup(React.createElement(DestinationLandingPage, { data: destinationPages.puntaCana }))
  assert.match(cancunHtml, /Read the Jain wedding catering checklist for Cancún/)
  assert.match(cancunHtml, /href="\/blog\/indian-wedding-catering-mexico-all-inclusive-resorts\/?#jain-catering-cancun"/)
  assert.doesNotMatch(puntaCanaHtml, /Read the Jain wedding catering checklist for Cancún/)
})

test("the owner-confirmed Jamaica destination is linked, sitemap-listed, and not excluded from indexing", () => {
  assert.doesNotMatch(jamaicaLayout, /index: false|noindex|availability is not currently verified/)
  assert.match(jamaicaLayout, /offers destination-wedding planning in Mexico, Jamaica, and Punta Cana/)
  assert.match(destinationsHub, /href: "\/destinations\/jamaica-indian-wedding\/"/)
  assert.match(destinationsHub, /href: "\/destinations\/punta-cana-indian-wedding\/"/)
  assert.match(sitemap, /path: "\/destinations\/jamaica-indian-wedding\/"/)
  const config = read("../next.config.mjs")
  assert.doesNotMatch(config, /source: '\/destinations\/jamaica-indian-wedding'/)
  assert.match(config, /source: '\/terms', headers: \[\{ key: 'X-Robots-Tag', value: 'noindex, follow'/)
})
