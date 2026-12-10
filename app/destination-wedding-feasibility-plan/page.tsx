import { FeasibilityBriefPreview } from "@/components/feasibility-brief-preview"
import Link from "next/link"
import { SeoNav } from "@/components/seo-nav"
import {
  destinationFeasibilityCredit,
  destinationFeasibilityPlan,
  getFeasibilityPlanCta,
} from "@/lib/destination-feasibility-plan"
import { buildBreadcrumb, buildFaqSchema, buildMetadata, buildServiceSchema, JsonLd } from "@/lib/seo"
import { ChatWithMinisAssistantButton } from "@/components/chat-with-minis-assistant-button"

export const metadata = buildMetadata({
  path: destinationFeasibilityPlan.href,
  title: "$300 Destination Wedding Feasibility Plan",
  description:
    "Turn your guest count, events, travel obligations, working budget, and current proposals into a written destination-wedding action plan for Mexico, Jamaica, or Punta Cana.",
  keywords:
    "destination wedding feasibility plan, Indian destination wedding consultation, Mexico wedding budget review, Punta Cana wedding planning consultation, Gujarati destination wedding planning",
})

const serviceSchema = buildServiceSchema({
  name: destinationFeasibilityPlan.name,
  description: destinationFeasibilityPlan.description,
  url: destinationFeasibilityPlan.href,
  category: "Destination Wedding Feasibility and Planning",
  areaServed: ["Mexico", "Jamaica", "Punta Cana, Dominican Republic"],
  offers: [
    {
      name: destinationFeasibilityPlan.name,
      price: destinationFeasibilityPlan.price,
      description: destinationFeasibilityPlan.description,
    },
  ],
})

const breadcrumbSchema = buildBreadcrumb([
  { name: destinationFeasibilityPlan.name, url: destinationFeasibilityPlan.href },
])

const faqItems = [
  {
    question: "Is the free call still available?",
    answer:
      "Yes. Start with a free 30-minute introductory consultation. We use the call to understand the wedding, confirm whether CeremonyVerse serves the destination and wedding type, and explain the appropriate next step. The paid plan begins only after the written scope and payment terms are accepted.",
  },
  {
    question: "Is the $300 fee refundable?",
    answer: destinationFeasibilityCredit,
  },
  {
    question: "Does the plan tell us which resort to book?",
    answer:
      "The plan can compare current written information and identify which options deserve further review. It is not a resort quote, availability confirmation, or booking authorization. A resort should not be selected until its current written proposal, policies, and contract terms are reviewed.",
  },
  {
    question: "Will CeremonyVerse tell us that our budget is guaranteed to work?",
    answer:
      "No. The plan uses the couple's own figures and available current documents to identify feasibility questions, pressure points, and next decisions. Resort, vendor, travel, currency, tax, and service-charge changes prevent any responsible guarantee.",
  },
]

export default function DestinationWeddingFeasibilityPlanPage() {
  const feasibilityCta = getFeasibilityPlanCta()

  return (
    <main className="min-h-screen bg-[#faf8f5] text-[#1f1f1f]">
      <JsonLd id="schema-service" data={serviceSchema} />
      <JsonLd id="schema-breadcrumb" data={breadcrumbSchema} />
      <JsonLd id="schema-faq" data={buildFaqSchema(faqItems)} />
      <SeoNav />

      <section className="bg-[#1f1f1f] px-6 py-20 text-white sm:py-28">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#c5a059]">
            A paid decision plan—not a paid sales call
          </p>
          <h1 className="font-serif text-4xl font-semibold leading-tight !text-white sm:text-6xl">
            Know what needs to be true before you commit
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 !text-white/80">
            The {destinationFeasibilityPlan.name} turns the facts you already have into a written path forward
            for a Gujarati or Hindu destination wedding across Mexico, Jamaica, or Punta Cana.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={destinationFeasibilityPlan.contactHref}
              className="inline-flex rounded-full bg-[#c5a059] px-8 py-4 text-sm font-semibold !text-[#1f1f1f]"
            >
              Request a Free 30-Minute Consultation
            </Link>
            <a
              href={feasibilityCta.href}
              {...(feasibilityCta.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="inline-flex rounded-full border border-[#c5a059] px-8 py-4 text-sm font-semibold !text-white"
            >
              {feasibilityCta.label}
            </a>
            <ChatWithMinisAssistantButton variant="light" source="feasibility-hero" className="px-8 py-4" />
            <span className="text-sm !text-white/70">No payment is collected through the inquiry form.</span>
          </div>
        </div>
      </section>

      <section className="px-6 py-6">
        <div className="mx-auto max-w-6xl rounded-2xl border border-[#e6dfd5] bg-white p-6 sm:p-7">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">Proof &amp; trust</p>
              <h3 className="mt-2 font-serif text-xl font-semibold">Founder experience, independent reviews</h3>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[#4d403a]">
                This plan draws on Mini&apos;s three family destination weddings in Mexico and the written questions that secured satvik &amp; Jain confirmations. Event photos are family celebrations, not client projects. Client case studies will be published only with written permission — until then, see our independent profile.
              </p>
              <p className="mt-2 text-xs leading-5 text-[#6a5b52]">Prefer to talk first? <Link href="/schedule/?from=feasibility-trust" className="font-semibold text-[#7a6841] underline">Book a free 30-min consultation</Link> — replies within 24 hours.</p>
            </div>
            <a href="https://www.trustpilot.com/review/ceremonyverse.com" target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#7a6841] px-6 py-3 text-sm font-semibold text-white">
              Read independent reviews on Trustpilot →
            </a>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <article className="rounded-3xl border border-[#d9cfbf] bg-white p-8 shadow-sm sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a6841]">One-time service fee</p>
            <p className="mt-5 font-serif text-6xl font-semibold">{destinationFeasibilityPlan.priceLabel}</p>
            <p className="mt-5 leading-7 text-[#4d403a]">{destinationFeasibilityPlan.bestFor}</p>
            <div className="mt-7 rounded-2xl bg-[#f4eee4] p-5 text-sm leading-6 text-[#4d403a]">
              {destinationFeasibilityCredit}
            </div>
          </article>

          <article className="rounded-3xl border border-[#d9cfbf] bg-white p-8 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a6841]">What you receive</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold">A decision you can use after the call</h2>
            <ul className="mt-7 space-y-4 leading-7 text-[#4d403a]">
              {destinationFeasibilityPlan.includes.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="font-semibold text-[#7a6841]">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <FeasibilityBriefPreview />

      <section className="bg-white px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a6841]">Simple path</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">Free consultation → paid plan → informed decision</h2>
          </div>
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              ["01", "Free 30-minute consultation", "Book on Mini's Google Calendar with no registration required. We listen first, understand what help you need, and identify which facts or documents are needed. The call is introductory and is not the paid written plan."],
              ["02", "$300 working plan", "After secure payment and confirmation of the written scope, Mini reviews your numbers and current information, holds the working session, and prepares the action brief."],
              ["03", "Choose your next step", "Use the plan on its own, revise the wedding assumptions, or sign a CeremonyVerse destination-planning contract within 30 days after plan delivery and receive the full $300 credit toward your CeremonyVerse planning service fee."],
            ].map(([number, title, text]) => (
              <li key={number} className="rounded-2xl border border-[#e6dfd5] bg-[#faf8f5] p-7">
                <span className="font-semibold text-[#7a6841]">{number}</span>
                <h3 className="mt-3 font-serif text-2xl font-semibold">{title}</h3>
                <p className="mt-4 text-sm leading-6 text-[#4d403a]">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-2">
          <article className="rounded-3xl border border-[#d9cfbf] bg-white p-8 sm:p-10">
            <h2 className="font-serif text-3xl font-semibold">Bring what you already have</h2>
            <ul className="mt-6 space-y-3 leading-7 text-[#4d403a]">
              <li>• Possible dates and destination ideas</li>
              <li>• Likely and maximum guest counts</li>
              <li>• Event count and non-negotiable ceremonies</li>
              <li>• The total working budget and what it must cover</li>
              <li>• Guest origins and any family-paid rooms, flights, or transfers</li>
              <li>• Up to two current written proposals, if already received</li>
            </ul>
            <Link href="/planning-tools/" className="mt-7 inline-flex font-semibold text-[#7a6841] underline underline-offset-4">
              Use the free planning tools first
            </Link>
          </article>

          <article className="rounded-3xl bg-[#1f1f1f] p-8 text-white sm:p-10">
            <h2 className="font-serif text-3xl font-semibold !text-white">What this plan does not include</h2>
            <ul className="mt-6 space-y-3 leading-7 !text-white/75">
              {destinationFeasibilityPlan.excludes.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="!text-[#c5a059]">—</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-7 text-sm leading-6 !text-white/65">
              Delivery timing, documents to be reviewed, and any project-specific limits are confirmed in writing before payment.
            </p>
          </article>
        </div>
      </section>

      <section className="bg-[#f0ebe3] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl">
          <h2 className="text-center font-serif text-4xl font-semibold sm:text-5xl">Questions before paying</h2>
          <div className="mt-10 space-y-4">
            {faqItems.map((item) => (
              <details key={item.question} className="rounded-2xl border border-[#d9cfbf] bg-white p-6">
                <summary className="cursor-pointer font-semibold">{item.question}</summary>
                <p className="mt-4 leading-7 text-[#4d403a]">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#7a6841] px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-4xl font-semibold !text-white sm:text-5xl">Start by telling us the facts</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 !text-white/85">
            The free consultation determines whether CeremonyVerse can help with your needs and whether the {destinationFeasibilityPlan.shortName} is the appropriate next step. There is no payment or contract required to submit the inquiry.
          </p>
          <div className="mx-auto mt-6 max-w-2xl rounded-2xl border border-white/20 bg-white/10 p-4 text-left backdrop-blur-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#f0dfbd]">What happens after you book</p>
            <ol className="mt-3 space-y-1.5 text-sm leading-6 text-white/90">
              <li>1. Instant calendar confirmation with video link</li>
              <li>2. We review your room-block, proposal, and budget notes before the call</li>
              <li>3. 30-minute call — you leave knowing if the $300 written plan is the right next step</li>
            </ol>
            <p className="mt-3 text-xs leading-5 text-white/70">Replies within 24 hours · bhamini@ceremonyverse.com · WhatsApp +1 (215) 341-9990</p>
          </div>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href={destinationFeasibilityPlan.contactHref}
              className="inline-flex rounded-full bg-white px-8 py-4 text-sm font-semibold !text-[#1f1f1f]"
            >
              Request a Free 30-Minute Consultation
            </Link>
            <ChatWithMinisAssistantButton variant="light" source="feasibility-final" className="px-8 py-4" />
          </div>
          <p className="mt-4 text-xs leading-5 text-white/70">Replies within 24 hours · Prefer WhatsApp? <a href="https://wa.me/12153419990" className="underline">+1 (215) 341-9990</a></p>
        </div>
      </section>
    </main>
  )
}
