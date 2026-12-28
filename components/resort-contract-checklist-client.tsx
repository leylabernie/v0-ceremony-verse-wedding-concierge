"use client"

import Link from "next/link"
import { useMemo, useState } from "react"
import { CheckCircle2, Lock, Printer } from "lucide-react"
import { trackEvent } from "@/lib/analytics"
import { useLocalStorageState } from "@/hooks/use-local-storage-state"
import {
  RESORT_CONTRACT_CHECKLIST_ITEMS,
  type ChecklistCategory,
} from "@/lib/resort-contract-checklist"

const DESTINATIONS = [
  "Cancún, Mexico",
  "Riviera Maya, Mexico",
  "Los Cabos, Mexico",
  "Jamaica",
  "Punta Cana, Dominican Republic",
  "Still comparing destinations",
] as const

const CATEGORIES: ("All" | ChecklistCategory)[] = [
  "All",
  "Room Block & Money",
  "Vendors & Mandap",
  "Ceremony & Weather",
  "Catering & Kitchen",
]

const fieldClass =
  "mt-1.5 block w-full rounded-xl border border-[#d9cfbf] bg-white px-3.5 py-2.5 text-sm text-[#1f1f1f] outline-none focus:border-[#7a6841]"

export function ResortContractChecklistClient() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [whatsapp, setWhatsapp] = useState("")
  const [destination, setDestination] = useState<string>("Cancún, Mexico")
  const [guestCount, setGuestCount] = useState("")
  const [website, setWebsite] = useState("") // honeypot

  const [status, setStatus] = useState<"idle" | "submitting">("idle")
  const [validationError, setValidationError] = useState("")
  const [unlocked, setUnlocked] = useLocalStorageState<boolean>(
    "cv-contract-checklist-unlocked-v1",
    false,
  )
  const [checkedMap, setCheckedMap] = useLocalStorageState<Record<string, boolean>>(
    "cv-contract-checklist-checks-v1",
    {},
  )
  const [deliveryState, setDeliveryState] = useState<"none" | "sent" | "fallback">("none")
  const [activeCategory, setActiveCategory] = useState<"All" | ChecklistCategory>("All")

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return RESORT_CONTRACT_CHECKLIST_ITEMS
    return RESORT_CONTRACT_CHECKLIST_ITEMS.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  const verifiedCount = RESORT_CONTRACT_CHECKLIST_ITEMS.filter((item) => checkedMap[item.id]).length

  const whatsappFallbackHref = useMemo(() => {
    const lines = [
      "Hi Mini! I unlocked the 12-Point Resort Contract Trap Checklist and wanted to share my wedding details:",
      name.trim() ? `• Name: ${name.trim()}` : "",
      email.trim() ? `• Email: ${email.trim()}` : "",
      whatsapp.trim() ? `• WhatsApp: ${whatsapp.trim()}` : "",
      destination ? `• Target Destination: ${destination}` : "",
      guestCount.trim() ? `• Estimated Guest Count: ${guestCount.trim()}` : "",
    ].filter(Boolean)
    return `https://wa.me/12153419990?text=${encodeURIComponent(lines.join("\n"))}`
  }, [destination, email, guestCount, name, whatsapp])

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === "submitting") return

    const trimmedEmail = email.trim()
    const trimmedWhatsapp = whatsapp.trim()

    if (!trimmedEmail && trimmedWhatsapp.replace(/\s+/g, "").length < 7) {
      setValidationError("Please enter your email or WhatsApp number to unlock all 12 points.")
      return
    }
    if (trimmedEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setValidationError("Please enter a valid email address (or leave Email blank and enter WhatsApp).")
      return
    }

    setValidationError("")
    setStatus("submitting")

    try {
      const response = await fetch("/api/lead-capture/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: trimmedEmail,
          whatsapp: trimmedWhatsapp,
          destination,
          guestCount: guestCount.trim(),
          source: "resort-contract-checklist",
          calculatorType: "12-point-resort-contract-checklist",
          pageUrl:
            typeof window !== "undefined"
              ? window.location.href
              : "https://www.ceremonyverse.com/resort-contract-checklist/",
          results: {
            destination,
            guestCount: guestCount.trim() || "Unspecified",
          },
          website,
        }),
      })

      const result = await response.json().catch(() => ({}))
      if (!response.ok || !result.success) {
        setDeliveryState("fallback")
      } else {
        setDeliveryState("sent")
      }
      trackEvent("calculator_lead_capture", {
        calculatorType: "resort-contract-checklist",
        destination,
      })
      setUnlocked(true)
    } catch {
      setDeliveryState("fallback")
      setUnlocked(true)
    } finally {
      setStatus("idle")
    }
  }

  return (
    <div className="space-y-10">
      {!unlocked ? (
        <section
          aria-labelledby="unlock-checklist-heading"
          className="rounded-3xl border-2 border-[#7a6841] bg-white p-7 shadow-sm sm:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">
                Free instant unlock · No credit card
              </p>
              <h2 id="unlock-checklist-heading" className="mt-2 font-serif text-3xl font-semibold text-[#1f1f1f]">
                Unlock all 12 contract clauses on-screen now
              </h2>
              <p className="mt-3 text-sm leading-6 text-[#4d403a]">
                Share your name, email or WhatsApp, and wedding context below to reveal the full 12-point checklist
                immediately on this page (with interactive checkboxes you can save or print).
              </p>
              <ul className="mt-5 space-y-2.5 text-sm leading-6 text-[#4d403a]">
                <li className="flex gap-2.5">
                  <span aria-hidden="true" className="font-semibold text-[#7a6841]">✓</span>
                  <span>Room-block attrition &amp; penalty-free release cutoffs</span>
                </li>
                <li className="flex gap-2.5">
                  <span aria-hidden="true" className="font-semibold text-[#7a6841]">✓</span>
                  <span>Outside mandap, decorator, DJ &amp; vendor-meal fees</span>
                </li>
                <li className="flex gap-2.5">
                  <span aria-hidden="true" className="font-semibold text-[#7a6841]">✓</span>
                  <span>Open-flame Havan permits &amp; named indoor rain backups</span>
                </li>
                <li className="flex gap-2.5">
                  <span aria-hidden="true" className="font-semibold text-[#7a6841]">✓</span>
                  <span>Pure-vegetarian, Jain &amp; satvik kitchen cross-contact terms</span>
                </li>
              </ul>
            </div>

            <form
              onSubmit={handleSubmit}
              data-checklist-unlock-form="true"
              className="rounded-2xl border border-[#e6dfd5] bg-[#faf8f5] p-6"
              noValidate
            >
              {/* Honeypot field — visually hidden, ignored by humans. */}
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-semibold text-[#1f1f1f] sm:col-span-2">
                  Your name <span className="font-normal text-[#5e4a40]">(optional)</span>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="e.g., Priya Patel"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className={fieldClass}
                  />
                </label>

                <label className="block text-sm font-semibold text-[#1f1f1f]">
                  Email address <span className="font-normal text-[#5e4a40]">(or WhatsApp)</span>
                  <input
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={fieldClass}
                  />
                </label>

                <label className="block text-sm font-semibold text-[#1f1f1f]">
                  WhatsApp number <span className="font-normal text-[#5e4a40]">(or Email)</span>
                  <input
                    type="tel"
                    name="whatsapp"
                    autoComplete="tel"
                    placeholder="+1 (555) 123-4567"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    className={fieldClass}
                  />
                </label>

                <label className="block text-sm font-semibold text-[#1f1f1f]">
                  Target destination
                  <select
                    name="destination"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className={fieldClass}
                  >
                    {DESTINATIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block text-sm font-semibold text-[#1f1f1f]">
                  Estimated guest count
                  <input
                    type="number"
                    min="1"
                    step="1"
                    name="guestCount"
                    inputMode="numeric"
                    placeholder="e.g., 130"
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className={fieldClass}
                  />
                </label>
              </div>

              {validationError ? (
                <p role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs text-[#a13b2f]">
                  {validationError}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-[#7a6841] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#5e4a40] disabled:opacity-60"
              >
                {status === "submitting" ? "Unlocking checklist…" : "Unlock the 12-Point Checklist Now"}
              </button>
              <p className="mt-3 text-center text-xs leading-5 text-[#5e4a40]">
                Unlocks immediately on this screen. If you enter an email, we also send a copy. See our{" "}
                <Link href="/privacy/" className="underline">
                  privacy notice
                </Link>
                .
              </p>
            </form>
          </div>
        </section>
      ) : null}

      {/* Preview when locked, or full 12-point interactive checklist when unlocked */}
      {!unlocked ? (
        <section aria-label="Checklist preview" className="space-y-5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">
                Preview · First 3 of 12 clauses
              </p>
              <h2 className="mt-1 font-serif text-3xl font-semibold text-[#1f1f1f]">
                What the 12-Point Checklist covers
              </h2>
            </div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5e4a40]">
              <Lock aria-hidden="true" className="size-3.5 text-[#7a6841]" />
              Items 04–12 unlock immediately above
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {RESORT_CONTRACT_CHECKLIST_ITEMS.slice(0, 3).map((item) => (
              <article key={item.id} className="rounded-2xl border border-[#e6dfd5] bg-white p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7a6841]">
                  {item.number} · {item.category}
                </p>
                <h3 className="mt-2 font-serif text-xl font-semibold text-[#1f1f1f]">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-[#4d403a]">
                  <strong className="text-[#1f1f1f]">Trap:</strong> {item.trap}
                </p>
              </article>
            ))}
          </div>
        </section>
      ) : (
        <section
          aria-label="Unlocked 12-Point Resort Contract Trap Checklist"
          data-checklist-unlocked="true"
          className="space-y-6"
        >
          <div className="rounded-2xl border-2 border-[#7a6841] bg-[#f4eee4] p-6 sm:p-8">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 aria-hidden="true" className="mt-1 size-6 shrink-0 text-[#7a6841]" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">
                    Unlocked · {verifiedCount} of {RESORT_CONTRACT_CHECKLIST_ITEMS.length} checked off
                  </p>
                  <h2 className="mt-1 font-serif text-3xl font-semibold text-[#1f1f1f]">
                    12-Point Mexico &amp; Caribbean Resort Contract Trap Checklist
                  </h2>
                  {deliveryState === "sent" ? (
                    <p role="status" className="mt-2 text-sm leading-6 text-[#4d403a]">
                      {email.trim()
                        ? `Unlocked on-screen and emailed to ${email.trim()}. Mini also received your destination/guest context.`
                        : "Unlocked on-screen and sent to Mini Patel with your WhatsApp contact and wedding context."}
                    </p>
                  ) : deliveryState === "fallback" ? (
                    <p role="status" className="mt-2 text-sm leading-6 text-[#4d403a]">
                      Your full 12-point checklist is unlocked below. Automated email delivery could not be confirmed, so
                      if you want Mini to review your numbers directly,{" "}
                      <a
                        href={whatsappFallbackHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#7a6841] underline"
                      >
                        send your context via WhatsApp
                      </a>{" "}
                      or email{" "}
                      <a href="mailto:bhamini@ceremonyverse.com" className="font-semibold text-[#7a6841] underline">
                        bhamini@ceremonyverse.com
                      </a>
                      .
                    </p>
                  ) : (
                    <p className="mt-2 text-sm leading-6 text-[#4d403a]">
                      Check off each item only after you receive a written answer from the resort — verbal reassurance
                      is not protection.
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-full border border-[#7a6841] bg-white px-5 py-2.5 text-xs font-semibold text-[#7a6841] transition hover:bg-[#7a6841] hover:text-white print:hidden"
              >
                <Printer aria-hidden="true" className="size-4" />
                Print / Save PDF
              </button>
            </div>

            <div className="mt-5 flex flex-wrap gap-2 print:hidden">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition ${
                    activeCategory === category
                      ? "border-[#7a6841] bg-[#7a6841] text-white"
                      : "border-[#d9cfbf] bg-white text-[#4d403a] hover:border-[#7a6841]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {filteredItems.map((item) => {
              const checked = !!checkedMap[item.id]
              return (
                <article
                  key={item.id}
                  data-checklist-item={item.id}
                  className={`rounded-2xl border p-6 transition ${
                    checked ? "border-[#7a6841] bg-[#f8f6f2]" : "border-[#e6dfd5] bg-white"
                  }`}
                >
                  <label className="flex cursor-pointer items-start gap-3">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) =>
                        setCheckedMap((prev) => ({ ...prev, [item.id]: e.target.checked }))
                      }
                      className="mt-1 size-4 shrink-0 accent-[#7a6841]"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#7a6841]">
                        {item.number} · {item.category}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl font-semibold text-[#1f1f1f]">
                        {item.title}
                      </h3>
                      <p className="mt-3 text-sm leading-6 text-[#4d403a]">
                        <strong className="text-[#1f1f1f]">The trap:</strong> {item.trap}
                      </p>
                      <p className="mt-2 rounded-xl bg-[#faf8f5] p-3 text-sm leading-6 text-[#4d403a]">
                        <strong className="text-[#7a6841]">Ask in writing:</strong> {item.clauseToDemand}
                      </p>
                    </div>
                  </label>
                </article>
              )
            })}
          </div>

          <div className="rounded-2xl bg-[#1f1f1f] p-7 text-white sm:p-9 print:hidden">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#c5a059]">
              Next step with your resort quotes
            </p>
            <h3 className="mt-2 font-serif text-3xl font-semibold !text-white">
              Want Mini to audit your resort proposal against all 12 points?
            </h3>
            <p className="mt-3 max-w-3xl text-sm leading-6 !text-white/80">
              Review up to two current resort proposals in writing with the $300 Feasibility &amp; Action Plan (100%
              credited toward an eligible CeremonyVerse planning contract signed within 30 days of delivery), or start
              with a free 30-minute consultation.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/pricing/?from=contract-checklist-unlocked"
                className="inline-flex rounded-full bg-[#c5a059] px-6 py-3 text-sm font-semibold !text-[#1f1f1f]"
              >
                See $300 Feasibility Plan &amp; Pricing
              </Link>
              <Link
                href="/schedule/?from=contract-checklist-unlocked"
                className="inline-flex rounded-full border border-white/60 px-6 py-3 text-sm font-semibold !text-white"
              >
                Book Free 30-Minute Consultation
              </Link>
              <Link
                href="/planning-tools/budget-tracker/"
                className="inline-flex rounded-full border border-white/30 px-5 py-3 text-sm font-semibold !text-[#e8cf9d]"
              >
                Open Budget Calculator
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
