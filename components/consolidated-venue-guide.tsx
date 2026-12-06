import Link from "next/link"
import type { VenuePlanningGuide } from "@/lib/venue-planning-guides"

/** Keep the original planning research and sources on the canonical resort page. */
export function ConsolidatedVenueGuide({ guide }: { guide: VenuePlanningGuide }) {
  return (
    <section id="venue-planning-guide" className="scroll-mt-28 bg-[#f2ece2] px-6 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#7a6841]">{guide.region} · Venue planning guide</p>
        <h2 className="mt-4 font-serif text-4xl font-semibold sm:text-5xl">The planner’s blueprint for {guide.venue}</h2>
        <p className="mt-5 max-w-4xl text-lg leading-8 text-[#4d403a]">{guide.intro}</p>
        <p className="mt-4 text-sm text-[#5e4a40]">Independent CeremonyVerse research · Sources reviewed September 14, 2026</p>
        {guide.blueprint.map((paragraph) => <p key={paragraph} className="mt-5 leading-7 text-[#4d403a]">{paragraph}</p>)}

        <h3 className="mt-12 font-serif text-3xl font-semibold">Critical venue logistics you need to know</h3>
        <p className="mt-4 leading-7 text-[#4d403a]">Published details are identified below. Planning steps are suggestions to discuss with the resort; unconfirmed access, capacity, and technical requirements remain questions for your contract.</p>
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {guide.logistics.map((item) => (
            <article key={item.title} className="rounded-2xl border border-[#d9cfbf] bg-white p-6">
              <h4 className="font-serif text-2xl font-semibold">{item.title}</h4>
              {item.fact && <p className="mt-4 rounded-xl bg-[#f2ece2] p-4 text-sm leading-6"><strong>Published detail:</strong> {item.fact}{item.source !== undefined && guide.sources[item.source] && <> <a href={guide.sources[item.source].href} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#705d37] underline">Official source</a>.</>}</p>}
              <p className="mt-4 leading-7 text-[#4d403a]">{item.advice}</p>
            </article>
          ))}
        </div>

        <h3 className="mt-12 font-serif text-3xl font-semibold">A four-day framework to adapt with your family</h3>
        <p className="mt-4 leading-7 text-[#4d403a]">Illustrative sequence only. Your rituals, flight patterns, and contracted spaces determine the final order and timing.</p>
        <ol className="mt-6 grid gap-4 sm:grid-cols-2">
          {guide.days.map((day) => <li key={day.day} className="rounded-xl border border-[#d9cfbf] bg-white p-6"><h4 className="font-semibold text-[#7a6841]">{day.day}</h4><p className="mt-3 leading-7 text-[#4d403a]">{day.plan}</p></li>)}
        </ol>
        <h3 className="mt-12 font-serif text-3xl font-semibold">Questions to settle before a deposit</h3>
        <ol className="mt-5 list-decimal space-y-3 pl-6 leading-7 text-[#4d403a]">{guide.questions.map((question) => <li key={question}>{question}</li>)}</ol>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/planning-tools/ceremony-timeline/" className="rounded-full bg-[#7a6841] px-6 py-3 font-semibold text-white">Build your free ceremony timeline</Link>
          <Link href="/planning-tools/budget-tracker/" className="rounded-full border border-[#7a6841] px-6 py-3 font-semibold text-[#7a6841]">Open the Budget Tracker</Link>
        </div>
        <h3 className="mt-12 font-serif text-2xl font-semibold">Sources and planning support</h3>
        <p className="mt-4 text-sm leading-6 text-[#4d403a]">Official pages reviewed September 14, 2026. Published terms can change and some resort pages contain older material; obtain a current written quote. CeremonyVerse is independent and does not claim a venue affiliation or a past wedding at this property.</p>
        <ul className="mt-4 space-y-2">{guide.sources.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-[#7a6841] underline">{source.label}</a></li>)}</ul>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/contact/?from=venue-planning-guide" className="rounded-full bg-[#7a6841] px-6 py-3 font-semibold text-white">Schedule a free 30-minute consultation</Link>
          <Link href="/destination-wedding-feasibility-plan/" className="px-2 py-3 font-semibold text-[#7a6841] underline">Explore the $300 Feasibility Plan →</Link>
        </div>
      </div>
    </section>
  )
}
