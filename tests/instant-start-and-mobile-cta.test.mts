import assert from "node:assert/strict"
import { createRequire } from "node:module"
import test from "node:test"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { getMobileStickyConfig } from "../components/mobile-sticky-cta"

const load = createRequire(import.meta.url)
const PricingPage = load("../app/pricing/page").default
const BuyFromIndiaPage = load("../app/buy-indian-wedding-outfits-from-india/page").default

test("pricing page shows Start Now — Reserve Spot, Book Free 30-Minute Consultation, and 3-step onboarding for $300, $150, and $200 tiers", () => {
  const html = renderToStaticMarkup(React.createElement(PricingPage))

  assert.match(html, /Start Now — Reserve Spot \(\$300\)/)
  assert.match(html, /Start Now — Reserve Spot \(\$150\)/)
  assert.match(html, /Start Now — Reserve Spot \(\$200\)/)
  assert.ok(
    (html.match(/Book Free 30-Minute Consultation/g) || []).length >= 3,
    "Expected Book Free 30-Minute Consultation alongside $300, $150, and $200 tiers",
  )

  for (const flowId of ["feasibility-300", "sourcing-150", "sourcing-200"]) {
    assert.ok(html.includes(`data-onboarding-flow="${flowId}"`), `missing onboarding block ${flowId}`)
  }
  assert.match(html, /1\. Pay \/ Reserve:/)
  assert.match(html, /2\. Upload \/ Share Resort Quote:/)
  assert.match(html, /2\. Share Outfit Inspiration:/)
  assert.match(html, /3\. 48-Hour Kickoff:/)
})

test("India shopping page surfaces Start Now — Reserve Spot and 3-step onboarding alongside free consultation", () => {
  const html = renderToStaticMarkup(React.createElement(BuyFromIndiaPage))

  assert.match(html, /data-onboarding-flow="india-sourcing"/)
  assert.match(html, /Start Now — Reserve Spot \(\$150 Groom\)/)
  assert.match(html, /Start Now — Reserve Spot \(\$200 Bridal\)/)
  assert.match(html, /Book Free 30-Minute Consultation/)
  assert.match(html, /48-Hour Kickoff:/)
})

test("MobileStickyCTA shows Audit My Resort Quote ($300) and Free 30-Min Call on blog posts and destination guides", () => {
  for (const path of [
    "/blog/hard-rock-cancun-vs-generations-riviera-maya-gujarati-wedding/",
    "/destinations/cancun-indian-wedding/",
    "/resorts/hard-rock-cancun-vs-generations-riviera-maya/",
    "/guides/moon-palace-cancun-wedding-planning/",
    "/indian-destination-wedding-planner-mexico/",
    "/nri-gujarati-wedding-planning-guide/",
  ]) {
    const cfg = getMobileStickyConfig(path)
    assert.equal(cfg.mode, "guide-dual", path)
    if (cfg.mode === "guide-dual") {
      assert.equal(cfg.auditLabel, "Audit My Resort Quote ($300)")
      assert.equal(cfg.callLabel, "Free 30-Min Call")
      assert.match(cfg.auditHref, /^\/destination-wedding-feasibility-plan\/\?from=/)
      assert.match(cfg.callHref, /^\/schedule\/\?from=/)
    }
  }

  const homeCfg = getMobileStickyConfig("/")
  assert.equal(homeCfg.mode, "default")
  const calcCfg = getMobileStickyConfig("/planning-tools/budget-tracker/")
  assert.equal(calcCfg.mode, "default")

  assert.equal(getMobileStickyConfig("/schedule/").mode, "hidden")
  assert.equal(getMobileStickyConfig("/booking-confirmed/").mode, "hidden")
})
