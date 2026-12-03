import assert from "node:assert/strict"
import { existsSync } from "node:fs"
import path from "node:path"
import test from "node:test"
import React from "react"
import { renderToStaticMarkup } from "react-dom/server"
import { NextRequest } from "next/server"
import { POST } from "../app/api/lead-capture/route"
import { CalculatorLeadCapture } from "../components/calculator-lead-capture"
import { GOOGLE_CALENDAR_BOOKING_URL } from "../lib/consultation-booking"
import { TOOLKIT_PDF } from "../lib/ceremony-toolkit"
import { buildCalculatorResultsEmail, CALCULATOR_TOOLKIT_PDF_URL } from "../lib/emails/calculator-results"

const lead = { name: "Test Person", email: "qa@example.com", source: "calculator", calculatorType: "budget-planner", results: { total: 13200, contingency: 1200 } }

type TestEmail = { to: string[]; text: string; html: string }

// NOTE: `withMail` intercepts outbound `fetch` calls to `https://api.resend.com/emails`
// to verify route status codes, idempotency, and generated plain-text/HTML email bodies
// locally. It does NOT prove live inbox delivery in production (which requires a real
// RESEND_API_KEY and verified domain DNS).
async function withMail(deliver: (payload: TestEmail) => boolean, run: (emails: TestEmail[]) => Promise<void>) {
  const originalFetch = globalThis.fetch
  const keys = ["RESEND_API_KEY", "CEREMONYVERSE_LEAD_FROM_EMAIL", "LEAD_SHEET_WEBHOOK_URL", "FOLLOW_UP_WEBHOOK_URL", "ESCALATION_WEBHOOK_URL"]
  const originalEnv = Object.fromEntries(keys.map(key => [key, process.env[key]]))
  for (const key of keys) delete process.env[key]
  process.env.RESEND_API_KEY = "local-test-key"
  process.env.CEREMONYVERSE_LEAD_FROM_EMAIL = "bhamini@ceremonyverse.com"
  const emails: TestEmail[] = []
  globalThis.fetch = async (url, options) => {
    assert.equal(String(url), "https://api.resend.com/emails")
    const payload = JSON.parse(String(options?.body))
    emails.push(payload)
    return new Response("{}", { status: deliver(payload) ? 200 : 503 })
  }
  try { await run(emails) } finally {
    globalThis.fetch = originalFetch
    for (const key of keys) {
      if (originalEnv[key] === undefined) delete process.env[key]
      else process.env[key] = originalEnv[key]
    }
  }
}

const request = (body: unknown, origin = "https://www.ceremonyverse.com") => new NextRequest("https://www.ceremonyverse.com/api/lead-capture/", {
  method: "POST", headers: { origin, "Content-Type": "application/json" }, body: JSON.stringify(body),
})

test("calculator succeeds only after the worksheet and business request are accepted", async () => {
  await withMail(() => true, async emails => {
    const response = await POST(request(lead))
    assert.equal(response.status, 200)
    assert.equal((await response.json()).delivery.confirmationEmail, true)
    assert.equal(emails.length, 2)
    const customer = emails.find(email => email.to.includes(lead.email))
    assert.ok(customer)
    assert.match(customer.text, /13200/)
    assert.match(customer.text, /1200/)
    assert.match(customer.text, /Is this the complete cost\?/)
    assert.match(customer.text, /before-signing-indian-wedding-resort-proposal/)
    assert.ok(customer.text.includes(CALCULATOR_TOOLKIT_PDF_URL))
    assert.ok(customer.html.includes(CALCULATOR_TOOLKIT_PDF_URL))
    assert.ok(existsSync(path.join(process.cwd(), "public", TOOLKIT_PDF)))
  })
})

test("email alone is sufficient to request the calculator breakdown without a name", async () => {
  await withMail(() => true, async emails => {
    const emailOnlyLead = { email: "email-only@example.com", source: "calculator", calculatorType: "budget-tracker", results: { totalBudget: "$65,000" } }
    const response = await POST(request(emailOnlyLead))
    assert.equal(response.status, 200)
    const body = await response.json()
    assert.equal(body.success, true)
    assert.equal(body.delivery.confirmationEmail, true)
    const customer = emails.find(email => email.to.includes("email-only@example.com"))
    assert.ok(customer)
    assert.match(customer.text, /Hi there,/)
    assert.ok(customer.text.includes(CALCULATOR_TOOLKIT_PDF_URL))
    assert.ok(customer.html.includes(CALCULATOR_TOOLKIT_PDF_URL))
  })
})

test("total delivery failure stays retryable and never reports success", async () => {
  await withMail(() => false, async () => {
    const response = await POST(request(lead))
    assert.equal(response.status, 503)
    assert.equal((await response.json()).success, false)
  })
})

test("a business-only delivery does not promise a customer worksheet email", async () => {
  await withMail(email => email.to.includes("bhamini@ceremonyverse.com"), async () => {
    const response = await POST(request(lead))
    assert.equal(response.status, 503)
    const result = await response.json()
    assert.equal(result.delivery.business, true)
    assert.equal(result.delivery.confirmationEmail, false)
    assert.equal(result.success, false)
  })
})

test("chat success requires a business handoff without pretending to email a worksheet", async () => {
  await withMail(() => true, async emails => {
    const response = await POST(request({ ...lead, source: "chat" }))
    assert.equal(response.status, 200)
    assert.equal(emails.length, 1)
    assert.deepEqual(emails[0].to, ["bhamini@ceremonyverse.com"])
  })
})

test("cross-origin requests do not send mail", async () => {
  await withMail(() => true, async emails => {
    const response = await POST(request(lead, "https://unrelated.example"))
    assert.equal(response.status, 403)
    assert.equal(emails.length, 0)
  })
})

test("worksheet HTML escapes user-controlled names and results", () => {
  const email = buildCalculatorResultsEmail({ name: "<script>alert(1)</script>", calculatorType: "budget", results: { note: "<img src=x onerror=alert(1)>" } })
  assert.doesNotMatch(email.html, /<script>|<img/)
  assert.match(email.html, /&lt;img/)
  assert.match(email.text, /<img src=x/)
})

test("identical retries preserve provider payloads and request identifiers", async () => {
  await withMail(() => true, async emails => {
    const first = await POST(request(lead))
    const second = await POST(request(lead))
    assert.equal((await first.json()).requestId, (await second.json()).requestId)
    assert.deepEqual(emails.slice(0, 2), emails.slice(2, 4))
  })
})

test("CalculatorLeadCapture renders pre-filled WhatsApp summary link and context-aware next-step CTAs", () => {
  const html = renderToStaticMarkup(
    React.createElement(CalculatorLeadCapture, {
      calculatorType: "budget-tracker",
      results: {
        destination: "Cancun, Mexico",
        guestCount: 150,
        estimatedTotal: 85000,
      },
    }),
  )

  assert.match(html, /Send via WhatsApp/)
  assert.match(html, /https:\/\/wa\.me\/12153419990\?text=/)
  assert.match(html, /Cancun%2C%20Mexico/)
  assert.match(html, /Guest%20Count%3A%20150/)
  assert.match(html, /Estimated%20Total%3A%20%2485%2C000/)
  assert.match(html, /Next step for your Cancun, Mexico wedding \(~150 guests\)/)
  assert.match(html, /href="\/schedule\/?\?from=budget-tracker-consultation&amp;destination=Cancun%2C\+Mexico&amp;guests=150&amp;estimate=85000"/)
  assert.match(html, /href="\/destination-wedding-feasibility-plan\/?\?from=budget-tracker-feasibility-plan&amp;destination=Cancun%2C\+Mexico&amp;guests=150&amp;estimate=85000"/)
  assert.match(html, /href="\/pricing\/?#founding-families"/)
  assert.match(html, /within 30 days after written plan delivery credits the full \$300/)
})

test("buildCalculatorResultsEmail includes consultation, $300 feasibility plan, Founding Families, and WhatsApp next steps", () => {
  const email = buildCalculatorResultsEmail({
    name: "Priya",
    calculatorType: "catering-calculator",
    destination: "Jamaica",
    results: { guests: 140, totalCost: 22400 },
  })

  assert.ok(email.text.includes(GOOGLE_CALENDAR_BOOKING_URL))
  assert.ok(email.html.includes(GOOGLE_CALENDAR_BOOKING_URL))
  assert.match(email.text, /https:\/\/www\.ceremonyverse\.com\/destination-wedding-feasibility-plan\/\?from=catering-calculator-email-feasibility-plan&destination=Jamaica/)
  assert.match(email.html, /https:\/\/www\.ceremonyverse\.com\/destination-wedding-feasibility-plan\/\?from=catering-calculator-email-feasibility-plan&amp;destination=Jamaica/)
  assert.match(email.text, /https:\/\/www\.ceremonyverse\.com\/pricing\/#founding-families/)
  assert.match(email.html, /https:\/\/www\.ceremonyverse\.com\/pricing\/#founding-families/)
  assert.match(email.text, /https:\/\/wa\.me\/12153419990\?text=/)
  assert.match(email.html, /https:\/\/wa\.me\/12153419990\?text=/)
  assert.match(email.text, /within 30 days after written plan delivery credits the full \$300/)
})

test("strategy-matcher and room-block-tracker emails accept email-only requests and link to the existing public PDF checklist in plain-text and HTML", async () => {
  await withMail(() => true, async emails => {
    const strategyRes = await POST(request({
      email: "matcher-only@example.com",
      source: "strategy-matcher",
      calculatorType: "consultation-wizard",
      results: { vision: "South Asian Destination Wedding", guestCount: "120" },
    }))
    assert.equal(strategyRes.status, 200)
    const strategyCustomer = emails.find(e => e.to.includes("matcher-only@example.com"))
    assert.ok(strategyCustomer)
    assert.ok(strategyCustomer.text.includes(CALCULATOR_TOOLKIT_PDF_URL))
    assert.ok(strategyCustomer.html.includes(CALCULATOR_TOOLKIT_PDF_URL))

    const roomBlockRes = await POST(request({
      email: "roomblock-only@example.com",
      source: "room-block-tracker",
      calculatorType: "master-room-block-spreadsheet",
    }))
    assert.equal(roomBlockRes.status, 200)
    const roomBlockCustomer = emails.find(e => e.to.includes("roomblock-only@example.com"))
    assert.ok(roomBlockCustomer)
    assert.ok(roomBlockCustomer.text.includes(CALCULATOR_TOOLKIT_PDF_URL))
    assert.ok(roomBlockCustomer.html.includes(CALCULATOR_TOOLKIT_PDF_URL))
    for (const customer of [strategyCustomer, roomBlockCustomer]) {
      assert.match(customer.text, /free 30-minute consultation/i)
      assert.match(customer.html, /free 30-minute consultation/i)
      assert.doesNotMatch(customer.text, /15-minute/i)
      assert.doesNotMatch(customer.html, /15-minute/i)
    }
    assert.ok(existsSync(path.join(process.cwd(), "public", TOOLKIT_PDF)))
  })
})
