# Stripe Checkout release runbook

CeremonyVerse checkout uses the existing Stripe account for the parent/payment entity **Glamour Retail & Events**. Checkout metadata records this exact entity name. Do not create a second Stripe account. The site never contains or commits a secret key; `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET` belong in Vercel Production Environment Variables.

## Products

- `f300`: Feasibility & Action Plan, USD $300.00. Credit terms are displayed before payment: credited toward an eligible CeremonyVerse planning service fee if the planning contract is signed within 30 days after written plan delivery; non-refundable once work begins.
- `f799`: Guided India Sourcing, USD $799.00. Product, shipping, customs, tax, brokerage, and alteration costs are separate unless agreed in writing.

The server-side catalogue in `lib/offers.ts` is the source of truth for amounts. Checkout metadata includes `offer`, `from`, and `legal_entity`; revenue can be filtered in Stripe by `offer` / `from` without opening another account.

## Configure and deploy

1. Deploy the app with `/api/checkout` and `/api/stripe/webhook` included.
2. In Vercel → Settings → Environment Variables → Production, set `STRIPE_SECRET_KEY` from the existing Glamour Retail & Events account and `NEXT_PUBLIC_SITE_URL=https://www.ceremonyverse.com`. Add `RESEND_API_KEY` if email notifications are wanted; `LEAD_NOTIFICATION_EMAIL` defaults to `bhamini@ceremonyverse.com`. Payment processing works without Resend, but the webhook response will show `notified:false`.
3. Optional: set `NEXT_PUBLIC_CHECKOUT_F300_URL` and/or `NEXT_PUBLIC_CHECKOUT_F799_URL` to exact Stripe Payment Link URLs. If unset, the first-party endpoint creates a hosted Checkout Session. The legacy `NEXT_PUBLIC_STRIPE_FEASIBILITY_URL` remains supported for the $300 offer.
4. Redeploy to load the Production environment.
5. In Stripe → Developers → Webhooks, add `https://www.ceremonyverse.com/api/stripe/webhook` and enable exactly:
   - `checkout.session.completed`
   - `checkout.session.async_payment_succeeded`
   - `payment_intent.succeeded`
   - `payment_intent.payment_failed`
6. Copy that endpoint's `whsec_…` signing secret into Vercel as `STRIPE_WEBHOOK_SECRET` (Production) and redeploy again.
7. Use Stripe's **Send test event** for `checkout.session.completed`; expect HTTP 200. `notified:false` is expected when Resend is not configured.
8. Verify a bad signature is rejected (HTTP 400):

   ```sh
   curl -i -X POST https://www.ceremonyverse.com/api/stripe/webhook \
     -H 'stripe-signature: bogus' -d '{}'
   ```

9. Run one real $300 purchase using the existing Stripe account and refund it the same day. Confirm the Checkout session, metadata, and refund in Stripe; do not claim the purchase is complete until verified.

## Safety and behavior

- If `STRIPE_SECRET_KEY` is absent, `/api/checkout` redirects to `/schedule/?from=checkout-unconfigured-…` rather than a dead page.
- Stripe verifies the untouched raw webhook body before any event data is read. Invalid signatures return 400; verified but irrelevant events are acknowledged with 200.
- Paid Checkout completion sends Mini an internal alert and a buyer confirmation through Resend when configured. Failed PaymentIntent alerts are Mini-only; no failed-payment email is sent to the buyer.
- Optional `STRIPE_STATEMENT_SUFFIX` is retried once without the suffix if Stripe rejects a statement-descriptor constraint. Keep the final composed descriptor within Stripe's account limit; do not fabricate an account prefix or change the legal account.
- Do not paste secret keys into source, issues, chat, or public environment variables.
