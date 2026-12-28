import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import test from "node:test"
import React, { Children, isValidElement, type ReactNode } from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { buildPlanningCalloutContent } from "../lib/dynamic-planning-callout"
import { DynamicPlanningCallout } from "../components/planning-tools/DynamicPlanningCallout"

const load = createRequire(import.meta.url)
const BudgetTrackerClient = load(
  "../app/planning-tools/budget-tracker/budget-tracker-client",
).BudgetTrackerClient

type ClickLink = { href?: string; onClick?: () => void; children?: ReactNode }
function findLinks(tree: ReactNode): ClickLink[] {
  return Children.toArray(tree).flatMap((node) => {
    if (!isValidElement<ClickLink>(node)) return []
    return [...(node.props.href ? [node.props] : []), ...findLinks(node.props.children)]
  })
}

const baseInput = {
  tool: "strategy-matcher" as const,
  guestCount: null,
  eldersTraveling: false,
  hasHavan: false,
  hasBaraat: false,
  hasOutdoorEvents: false,
  dietaryNeeds: [] as string[],
}

test("returns an honest default checklist when no triggers are active", () => {
  const budgetDefault = buildPlanningCalloutContent({ ...baseInput, tool: "budget-tracker" })
  const matcherDefault = buildPlanningCalloutContent(baseInput)
  assert.equal(budgetDefault.isDefault, true)
  assert.equal(budgetDefault.items.length, 0)
  assert.match(budgetDefault.intro, /Add your guest count/)
  assert.equal(matcherDefault.isDefault, true)
  assert.equal(matcherDefault.items.length, 0)
})

test("triggers room-block attrition and vendor fee warning strictly at 100+ guests", () => {
  const under = buildPlanningCalloutContent({ ...baseInput, guestCount: 99 })
  assert.ok(!under.items.some((i) => i.id === "room-block-fees"))

  const exact = buildPlanningCalloutContent({ ...baseInput, guestCount: 100 })
  const item = exact.items.find((i) => i.id === "room-block-fees")
  assert.ok(item)
  assert.match(item.detail, /100 guests/)
  assert.match(item.detail, /attrition penalties/i)
  assert.match(item.detail, /outside-vendor fees/i)
  assert.match(item.detail, /mandap/i)
  assert.match(exact.heading, /100 guests/)
})

test("triggers ceremony, comfort, weather, and dietary items dynamically", () => {
  const full = buildPlanningCalloutContent({
    tool: "budget-tracker",
    guestCount: 150,
    eldersTraveling: true,
    hasHavan: true,
    hasBaraat: true,
    hasOutdoorEvents: true,
    dietaryNeeds: ["Strict Jain Catering", "Satvik Menu Setup", "Pure Vegetarian Kitchen", "Halal Options"],
  })
  const ids = full.items.map((i) => i.id)
  assert.deepEqual(ids, [
    "room-block-fees",
    "havan-permits",
    "baraat-route",
    "elder-mobility",
    "weather-backup",
    "dietary-kitchen",
    "halal-kitchen",
  ])
  const vegItem = full.items.find((i) => i.id === "dietary-kitchen")!
  assert.match(vegItem.title, /Strict Jain Catering/)
  assert.match(vegItem.title, /Satvik Menu Setup/)
  assert.match(vegItem.title, /Pure Vegetarian Kitchen/)

  const standardOnly = buildPlanningCalloutContent({
    ...baseInput,
    dietaryNeeds: ["Standard International"],
  })
  assert.equal(standardOnly.items.length, 0)
})

test("renders ungated CTAs linking to /pricing and /schedule without any email wall markup", () => {
  const html = renderToStaticMarkup(
    React.createElement(DynamicPlanningCallout, {
      tool: "budget-tracker",
      guestCount: 120,
      eldersTraveling: true,
      hasHavan: true,
      hasBaraat: false,
      hasOutdoorEvents: true,
      dietaryNeeds: ["Strict Jain"],
    }),
  )
  assert.match(html, /data-dynamic-callout="budget-tracker"/)
  assert.match(html, /no email required/i)
  assert.match(html, /data-callout-item="room-block-fees"/)
  assert.match(html, /data-callout-item="havan-permits"/)
  assert.match(html, /data-callout-item="elder-mobility"/)
  assert.match(html, /data-callout-item="weather-backup"/)
  assert.match(html, /data-callout-item="dietary-kitchen"/)
  assert.ok(html.includes('href="/pricing?from=budget-tracker-callout-feasibility"') || html.includes('href="/pricing/?from=budget-tracker-callout-feasibility"'))
  assert.ok(html.includes('href="/schedule?from=budget-tracker-callout-consultation"') || html.includes('href="/schedule/?from=budget-tracker-callout-consultation"'))
  assert.doesNotMatch(html, /<input|<form|role="dialog"/i)
})

test("CTA clicks track intent safely without throwing when analytics is blocked", (t) => {
  const prior = Object.getOwnPropertyDescriptor(globalThis, "window")
  const ga = t.mock.fn()
  Object.defineProperty(globalThis, "window", { configurable: true, value: { gtag: ga } })
  t.after(() => {
    if (prior) Object.defineProperty(globalThis, "window", prior)
    else Reflect.deleteProperty(globalThis, "window")
  })

  const nodes = findLinks(
    DynamicPlanningCallout({ ...baseInput, tool: "strategy-matcher", guestCount: 140 }),
  )
  assert.equal(nodes.length, 2)
  assert.equal(nodes[0].href, "/pricing/?from=strategy-matcher-callout-feasibility")
  assert.equal(nodes[1].href, "/schedule/?from=strategy-matcher-callout-consultation")
  nodes[0].onClick!()
  nodes[1].onClick!()
  assert.equal(ga.mock.calls.length, 2)
  assert.deepEqual(ga.mock.calls[0].arguments, [
    "event",
    "calculator_cta_click",
    {
      calculator_name: "strategy-matcher",
      source: "strategy-matcher-callout",
      placement: "dynamic_callout",
      next_step: "feasibility_plan",
      has_100_plus_guests: true,
      checklist_item_count: 1,
    },
  ])
  assert.deepEqual(ga.mock.calls[1].arguments[2].next_step, "free_consultation")

  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: {
      gtag: () => {
        throw new Error("blocked")
      },
    },
  })
  assert.doesNotThrow(() => nodes[0].onClick!())
})

test("BudgetTrackerClient and StrategyMatcherClient wire the ungated callout cleanly", () => {
  const budgetHtml = renderToStaticMarkup(React.createElement(BudgetTrackerClient))
  assert.match(budgetHtml, /data-dynamic-callout="budget-tracker"/)
  assert.match(budgetHtml, /Tailor your written resort checklist/)
  assert.match(budgetHtml, /Open-flame Havan/)
  assert.match(budgetHtml, /Baraat procession/)

  const matcherSrc = readFileSync(
    new URL("../app/planning-tools/strategy-matcher/strategy-matcher-client.tsx", import.meta.url),
    "utf8",
  )
  assert.match(matcherSrc, /"Mandap \/ Havan \(Open Flame\)"/)
  const step5CalloutIndex = matcherSrc.indexOf("<DynamicPlanningCallout {...calloutProps} />")
  const formIndex = matcherSrc.indexOf("<form onSubmit={handleSubmit}")
  assert.ok(step5CalloutIndex > -1 && formIndex > step5CalloutIndex, "Step 5 callout must sit above the optional email form")
  assert.ok(matcherSrc.includes('<DynamicPlanningCallout {...calloutProps} className="mt-6" />'))
})
