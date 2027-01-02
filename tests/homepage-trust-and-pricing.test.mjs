import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import test from "node:test"

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8")
const homepage = read("../components/pages/home-page.tsx")
const pricing = read("../app/pricing/page.tsx")

test("homepage describes the three Mexico family weddings accurately and states the on-site scope", () => {
  assert.match(homepage, /Mini planned three multi-day family destination weddings in Mexico/)
  assert.match(homepage, /written satvik &amp; Jain catering confirmations/)
  for (const venue of ["Hard Rock Hotel Cancún", "Generations Riviera Maya", "Royalton"]) {
    assert.ok(homepage.includes(venue))
  }
  assert.match(homepage, /contracted local team runs the events/)
  assert.doesNotMatch(homepage, /CeremonyVerse is a new company|25%/i)
})

test("homepage makes the free paths, starting offers, credit terms, and first steps visible", () => {
  assert.match(homepage, /Your Dream Indian Destination Wedding, Thoughtfully Planned\./)
  assert.match(homepage, /Book Your Free 30-Minute Consultation/)
  assert.match(homepage, /See Real Wedding Experiences/)
  assert.ok(homepage.indexOf("See Real Wedding Experiences") < homepage.indexOf("Mini planned three multi-day family destination weddings"))
  assert.match(homepage, /href="\/real-weddings\/"/)
  assert.match(homepage, /optional.*\$300 Feasibility &amp; Action Plan/is)
  assert.match(homepage, /Meet Your Wedding Planning Team/)
  assert.match(homepage, /Founding Families Program \(5 Couples Only\)/)
  assert.match(homepage, /India Sourcing From \$150/)
  assert.match(homepage, /\$150 Groom Outfit Sourcing/)
  assert.match(homepage, /\$200 Bridal Lehenga Sourcing/)
  assert.match(homepage, /href="\/pricing\//)
  assert.match(homepage, /within 30 days of written plan delivery/)
  assert.match(homepage, /What Happens in Your First 48 Hours/)
  assert.match(homepage, /1\. Confirm your scope\./)
  assert.match(homepage, /2\. Share what you have\./)
  assert.match(homepage, /3\. Prepare for your working session\./)
  assert.match(homepage, /session and delivery dates are confirmed in your written scope/)
  assert.doesNotMatch(homepage, /scheduled within 48 hours|Primary paid wedge/i)
})

test("global layout highlights the five-couple program and retains the assistant mount", () => {
  const layout = read("../app/layout.tsx")
  assert.match(layout, /Founding Families Program \(5 Couples Only\)/)
  assert.match(layout, /Founding Families · 5 couples only/)
  assert.match(layout, /<MinisAssistantWidget\s*\/>/)
})

test("about pages identify the experience as family weddings without repetitive disclaimers", () => {
  for (const file of ["../app/about/page.tsx", "../app/about/mini/page.tsx"]) {
    const text = read(file)
    assert.match(text, /family (?:destination )?weddings|family celebrations/i, file)
    assert.match(text, /written satvik and Jain catering confirmations/i, file)
    assert.doesNotMatch(text, /not (?:CeremonyVerse )?client (?:projects|engagements|portfolio)|not a client project|I do not present them as a portfolio|CeremonyVerse is a new company/i, file)
  }
})
test("the pricing page offers a concise decision guide without removing written-scope boundaries", () => {
  assert.ok(pricing.indexOf("{tiers.map") < pricing.indexOf("{planningDecisionRoutes.map"))
  assert.match(pricing, /Choose your next conversation/)
  assert.match(pricing, /Start with the free consultation/)
  assert.match(pricing, /Use the \$300 feasibility plan/)
  assert.match(pricing, /They do not replace a wedding-specific written scope/)
})
