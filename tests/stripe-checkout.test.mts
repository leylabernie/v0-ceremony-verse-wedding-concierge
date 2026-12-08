import assert from "node:assert/strict"
import test from "node:test"
import Stripe from "stripe"
import { NextRequest } from "next/server"
import { GET as checkoutGet } from "../app/api/checkout/route.ts"
import { POST as webhookPost } from "../app/api/stripe/webhook/route.ts"
import { proxy } from "../proxy.ts"
import { buildCheckoutHref } from "../lib/checkout-links.ts"
import { OFFERS, PAYMENT_ENTITY, isOfferId } from "../lib/offers.ts"

const envKeys = [
  "STRIPE_SECRET_KEY",
  "STRIPE_WEBHOOK_SECRET",
  "NEXT_PUBLIC_SITE_URL",
  "NEXT_PUBLIC_CHECKOUT_F300_URL",
  "NEXT_PUBLIC_CHECKOUT_F799_URL",
  "NEXT_PUBLIC_STRIPE_FEASIBILITY_URL",
] as const

test("server-side offer catalogue has only the two approved USD prices and payment entity", () => {
  assert.equal(PAYMENT_ENTITY, "Glamour Retail & Events")
  assert.equal(OFFERS.f300.amount, 30_000)
  assert.equal(OFFERS.f799.amount, 79_900)
  assert.equal(isOfferId("f300"), true)
  assert.equal(isOfferId("f799"), true)
  assert.equal(isOfferId("f800"), false)
  assert.equal(isOfferId(undefined), false)
})

test("checkout links prefer valid HTTPS payment links and otherwise use first-party checkout", () => {
  const previous = Object.fromEntries(envKeys.map((key) => [key, process.env[key]]))
  try {
    delete process.env.NEXT_PUBLIC_CHECKOUT_F300_URL
    delete process.env.NEXT_PUBLIC_CHECKOUT_F799_URL
    delete process.env.NEXT_PUBLIC_STRIPE_FEASIBILITY_URL
    assert.equal(buildCheckoutHref("f300", "hero CTA"), "/api/checkout?offer=f300&from=hero-cta")
    assert.equal(buildCheckoutHref("f799", "pricing"), "/api/checkout?offer=f799&from=pricing")
    process.env.NEXT_PUBLIC_CHECKOUT_F300_URL = "javascript:alert(1)"
    assert.equal(buildCheckoutHref("f300"), "/api/checkout?offer=f300&from=site")
    process.env.NEXT_PUBLIC_CHECKOUT_F799_URL = "https://checkout.example.test/payment-link"
    assert.equal(buildCheckoutHref("f799"), "https://checkout.example.test/payment-link")
  } finally {
    for (const key of envKeys) {
      const value = previous[key]
      if (value === undefined) delete process.env[key]
      else process.env[key] = value
    }
  }
})

test("missing Stripe key routes checkout to the free scheduling fallback with offer context", async () => {
  const previous = Object.fromEntries(envKeys.map((key) => [key, process.env[key]]))
  try {
    delete process.env.STRIPE_SECRET_KEY
    delete process.env.NEXT_PUBLIC_SITE_URL
    const response = await checkoutGet(
      new NextRequest("https://www.ceremonyverse.com/api/checkout?offer=f300&from=homepage-hero"),
    )
    assert.equal(response.status, 303)
    assert.equal(response.headers.get("location"), "https://www.ceremonyverse.com/schedule/?from=checkout-unconfigured-f300")

    const invalid = await checkoutGet(
      new NextRequest("https://www.ceremonyverse.com/api/checkout?offer=other&from=homepage-hero"),
    )
    assert.equal(invalid.status, 303)
    assert.equal(invalid.headers.get("location"), "https://www.ceremonyverse.com/schedule/?from=checkout-invalid-offer")
  } finally {
    for (const key of envKeys) {
      const value = previous[key]
      if (value === undefined) delete process.env[key]
      else process.env[key] = value
    }
  }
})

test("proxy preserves page slash canonicalization without redirecting API/webhook traffic", () => {
  const api = proxy(new NextRequest("https://www.ceremonyverse.com/api/stripe/webhook"))
  assert.notEqual(api.status, 308)
  assert.equal(api.headers.get("location"), null)

  const legacySlashApi = proxy(new NextRequest("https://www.ceremonyverse.com/api/stripe/webhook/"))
  assert.notEqual(legacySlashApi.status, 308)
  assert.ok((legacySlashApi.headers.get("x-middleware-rewrite") || "").includes("/api/stripe/webhook"))

  const page = proxy(new NextRequest("https://www.ceremonyverse.com/pricing"))
  assert.equal(page.status, 308)
  assert.equal(page.headers.get("location"), "https://www.ceremonyverse.com/pricing/")

  for (const path of [
    "/blog/when-to-order-indian-wedding-outfits-nri-bride",
    "/blog/indian-destination-wedding-puerto-vallarta",
  ]) {
    const canonicalPage = proxy(new NextRequest(`https://www.ceremonyverse.com${path}`))
    assert.equal(canonicalPage.status, 308)
    assert.equal(canonicalPage.headers.get("location"), `https://www.ceremonyverse.com${path}/`)
  }
})

test("webhook rejects an invalid signature and acknowledges a valid irrelevant event", async () => {
  const previous = Object.fromEntries(envKeys.map((key) => [key, process.env[key]]))
  try {
    process.env.STRIPE_SECRET_KEY = "sk_test_local_test_only"
    process.env.STRIPE_WEBHOOK_SECRET = "whsec_local_test_only"
    const invalid = await webhookPost(
      new NextRequest("https://www.ceremonyverse.com/api/stripe/webhook", {
        method: "POST",
        headers: { "stripe-signature": "bogus" },
        body: "{}",
      }),
    )
    assert.equal(invalid.status, 400)
    assert.deepEqual(await invalid.json(), { received: false, reason: "bad-signature" })

    const payload = JSON.stringify({
      id: "evt_local_unhandled",
      object: "event",
      api_version: "2025-10-29.clover",
      created: 1_700_000_000,
      data: { object: { id: "prod_local", object: "product" } },
      livemode: false,
      pending_webhooks: 1,
      request: null,
      type: "product.created",
    })
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY)
    const signature = stripe.webhooks.generateTestHeaderString({
      payload,
      secret: process.env.STRIPE_WEBHOOK_SECRET,
    })
    const accepted = await webhookPost(
      new NextRequest("https://www.ceremonyverse.com/api/stripe/webhook", {
        method: "POST",
        headers: { "stripe-signature": signature },
        body: payload,
      }),
    )
    assert.equal(accepted.status, 200)
    assert.deepEqual(await accepted.json(), { received: true, ignored: true })
  } finally {
    for (const key of envKeys) {
      const value = previous[key]
      if (value === undefined) delete process.env[key]
      else process.env[key] = value
    }
  }
})
