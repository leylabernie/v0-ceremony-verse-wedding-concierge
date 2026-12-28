import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { createRequire } from "node:module"
import test from "node:test"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { NextRequest } from "next/server"
import { POST } from "../app/api/lead-capture/route"
import { RESORT_CONTRACT_CHECKLIST_ITEMS } from "../lib/resort-contract-checklist"

const load = createRequire(import.meta.url)
const checklistMod = load("../app/resort-contract-checklist/page")
const ChecklistPage = checklistMod.default
const checklistMeta = checklistMod.metadata
const BlogIndexPage = load("../app/blog/page").default
const FreeGuidesPage = load("../app/free-guides/page").default
const GlobalFooter = load("../components/global-footer").GlobalFooter
const sitemap = load("../app/sitemap").default

type TestEmail = { to: string[]; subject: string; text: string; html: string }

async function withMail(
  deliver: (payload: TestEmail) => boolean,
  run: (emails: TestEmail[]) => Promise<void>,
) {
  const originalFetch = globalThis.fetch
  const keys = ["RESEND_API_KEY", "CEREMONYVERSE_LEAD_FROM_EMAIL", "LEAD_SHEET_WEBHOOK_URL"]
  const originalEnv = Object.fromEntries(keys.map((key) => [key, process.env[key]]))
  for (const key of keys) delete process.env[key]
  process.env.RESEND_API_KEY = "local-test-key"
  process.env.CEREMONYVERSE_LEAD_FROM_EMAIL = "bhamini@ceremonyverse.com"
  const emails: TestEmail[] = []
  globalThis.fetch = async (url, options) => {
    assert.equal(String(url), "https://api.resend.com/emails")
    const payload = JSON.parse(String(options?.body)) as TestEmail
    emails.push(payload)
    return new Response("{}", { status: deliver(payload) ? 200 : 503 })
  }
  try {
    await run(emails)
  } finally {
    globalThis.fetch = originalFetch
    for (const key of keys) {
      if (originalEnv[key] === undefined) delete process.env[key]
      else process.env[key] = originalEnv[key]
    }
  }
}

const request = (body: unknown) =>
  new NextRequest("https://www.ceremonyverse.com/api/lead-capture/", {
    method: "POST",
    headers: {
      origin: "https://www.ceremonyverse.com",
      "Content-Type": "application/json",
    },
    body: JSON.stringify(body),
  })

test("12-Point Resort Contract Checklist covers all required topics", () => {
  assert.equal(RESORT_CONTRACT_CHECKLIST_ITEMS.length, 12)
  const combined = RESORT_CONTRACT_CHECKLIST_ITEMS.map(
    (item) => `${item.title} ${item.trap} ${item.clauseToDemand}`,
  ).join(" ")
  for (const pattern of [
    /attrition/i,
    /mandap/i,
    /day pass|day-pass/i,
    /open-flame Havan/i,
    /indoor.*rain/i,
    /vegetarian/i,
    /Jain/i,
    /satvik/i,
  ]) {
    assert.match(combined, pattern)
  }
})

test("/api/lead-capture/ supports Email or WhatsApp for resort-contract-checklist while preserving email requirement on calculator", async () => {
  await withMail(() => true, async (emails) => {
    // 1. WhatsApp-only works for resort-contract-checklist and notifies Mini.
    const waRes = await POST(
      request({
        name: "Asha",
        whatsapp: "+1 215-555-0199",
        destination: "Cancún, Mexico",
        guestCount: "140",
        source: "resort-contract-checklist",
      }),
    )
    assert.equal(waRes.status, 200)
    const waBody = await waRes.json()
    assert.equal(waBody.success, true)
    assert.equal(waBody.delivery.business, true)
    assert.equal(waBody.delivery.confirmationEmail, false)
    assert.equal(emails.length, 1)
    assert.deepEqual(emails[0].to, ["bhamini@ceremonyverse.com"])
    assert.match(emails[0].text, /\+1 215-555-0199/)

    // 2. Email-provided on resort-contract-checklist sends both checklist email & business handoff.
    const emailRes = await POST(
      request({
        name: "Rohan",
        email: "rohan@example.com",
        destination: "Riviera Maya, Mexico",
        guestCount: "120",
        source: "resort-contract-checklist",
      }),
    )
    assert.equal(emailRes.status, 200)
    const emailBody = await emailRes.json()
    assert.equal(emailBody.delivery.confirmationEmail, true)
    const customerEmail = emails.find((e) => e.to.includes("rohan@example.com"))
    assert.ok(customerEmail)
    assert.match(customerEmail.text, /12-Point Mexico & Caribbean Resort Contract Trap Checklist/)
    assert.match(customerEmail.text, /01\. Room-block attrition threshold/)

    // 3. Missing both email and whatsapp fails with 400.
    const emptyRes = await POST(
      request({
        name: "Empty",
        source: "resort-contract-checklist",
      }),
    )
    assert.equal(emptyRes.status, 400)

    // 4. Existing calculator source still rejects WhatsApp-only without email.
    const calcRes = await POST(
      request({
        whatsapp: "+1 215-555-0199",
        source: "calculator",
        calculatorType: "budget-tracker",
      }),
    )
    assert.equal(calcRes.status, 400)
  })
})

test("/resort-contract-checklist/ renders canonical metadata, schemas, unlock form, and preview", () => {
  assert.equal(
    checklistMeta.alternates.canonical,
    "https://www.ceremonyverse.com/resort-contract-checklist/",
  )

  const html = renderToStaticMarkup(React.createElement(ChecklistPage))
  const scripts = [
    ...html.matchAll(/<script id="([^"]+)" type="application\/ld\+json">([\s\S]*?)<\/script>/g),
  ].map((match) => ({ id: match[1], data: JSON.parse(match[2]) as { "@type": string } }))

  assert.deepEqual(
    scripts.map((s) => [s.id, s.data["@type"]]),
    [
      ["schema-breadcrumb", "BreadcrumbList"],
      ["schema-tool", "WebApplication"],
      ["schema-faq", "FAQPage"],
    ],
  )

  assert.match(html, /data-checklist-unlock-form="true"/)
  assert.match(html, /name="name"/)
  assert.match(html, /name="email"/)
  assert.match(html, /name="whatsapp"/)
  assert.match(html, /name="destination"/)
  assert.match(html, /name="guestCount"/)
  assert.match(html, /not client projects or testimonials/i)
  assert.match(html, /FST ST15578/)
})

test("/resort-contract-checklist/ is linked in Navigation, /blog/, /free-guides/, GlobalFooter, and sitemap.ts", () => {
  const navSrc = readFileSync(new URL("../components/navigation.tsx", import.meta.url), "utf8")
  assert.ok(navSrc.includes('href: "/resort-contract-checklist/"'))

  for (const Comp of [BlogIndexPage, FreeGuidesPage, GlobalFooter]) {
    const html = renderToStaticMarkup(React.createElement(Comp))
    assert.ok(html.includes("/resort-contract-checklist"))
  }

  const entries = sitemap() as Array<{ url: string }>
  assert.ok(
    entries.some(
      (entry) => entry.url === "https://www.ceremonyverse.com/resort-contract-checklist/",
    ),
  )
})
