import Link from "next/link"
import { buildMetadata, buildBreadcrumb, JsonLd } from "@/lib/seo"
import { YOUTUBE_CHANNEL_URL } from "@/lib/youtube"

export const metadata = buildMetadata({
  path: "/about/",
  title: "About CeremonyVerse — Gujarati & Hindu Wedding Support",
  description:
    "Learn how CeremonyVerse combines firsthand family-side destination-wedding experience, a documented planning process, and optional India wedding-outfit sourcing.",
})

const breadcrumbSchema = buildBreadcrumb([{ name: "About", url: "/about/" }])

const familyWeddings = [
  ["Hard Rock Hotel Cancún", "Approximately 150 guests"],
  ["Generations Riviera Maya", "Approximately 130 guests · February 2023"],
  ["Royalton resort in Mexico", "Approximately 80 guests · 2024"],
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#faf8f5] text-[#1f1f1f]">
      <JsonLd id="schema-breadcrumb" data={breadcrumbSchema} />

      <section className="bg-[#1f1f1f] px-6 py-24 text-[#f8f6f2]">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#c5a059]">About CeremonyVerse</p>
          <h1 className="font-serif text-4xl font-semibold leading-tight md:text-6xl">Family-side clarity, backed by destination experience</h1>
          <p className="mt-5 text-sm font-semibold uppercase tracking-[0.2em] text-[#c5a059]">Mini · Founder &amp; Destination Wedding Concierge · Philadelphia, USA</p>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-[#e8dfd2] md:text-xl">
            CeremonyVerse was shaped by firsthand family-side experience navigating multi-day Indian destination
            weddings in Mexico. It showed how easily resort decisions, cultural needs, guest logistics, wedding
            wardrobes, vendor responsibilities, and family communication can become disconnected.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/about/mini/" className="inline-flex rounded-full bg-[#c5a059] px-7 py-3 text-sm font-semibold text-[#1f1f1f]">
              Read Mini&rsquo;s full story →
            </Link>
            <Link href="/real-weddings/" className="inline-flex rounded-full border border-[#c5a059] px-7 py-3 text-sm font-semibold text-[#c5a059]">
              See the three family weddings that shaped the service
            </Link>
          </div>
        </div>
      </section>

      <section className="px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#7a6841]">What the experience taught us</p>
            <h2 className="font-serif text-4xl font-semibold sm:text-5xl">Turn wedding complexity into visible decisions</h2>
            <p className="mt-5 text-lg leading-8 text-[#4d403a]">Mini&apos;s family experience shaped the questions, safeguards, and practical support she brings to each planning conversation.</p>
            <p className="mt-4 text-[15px] leading-7 text-[#4d403a]">
              The same experience is on video. Watch the{" "}
              <a
                href={YOUTUBE_CHANNEL_URL}
                target="_blank"
                rel="me noopener noreferrer"
                className="font-semibold text-[#7a6841] underline"
              >
                CeremonyVerse YouTube channel
              </a>{" "}
              for short planning checklists and cost breakdowns.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              ["Multi-day event flow", "Keep ceremonies, family decisions, vendor deadlines, approvals, and on-site responsibilities in one working plan."],
              ["Guest and family logistics", "Organize travel origins, arrivals, rooms, accessibility needs, welcome details, and the information families need before the wedding."],
              ["Clear provider roles", "Record what CeremonyVerse, the destination team, the resort, each vendor, and the family are responsible for before paid work begins."],
            ].map(([title, detail]) => (
              <article key={title} className="rounded-2xl border border-[#e6dfd5] bg-white p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">Working principle</p>
                <h3 className="mt-3 font-serif text-2xl font-semibold">{title}</h3>
                <p className="mt-3 leading-7 text-[#4d403a]">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f4eee4] px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#7a6841]">Firsthand family experience</p>
            <h2 className="font-serif text-4xl font-semibold sm:text-5xl">Three Mexico weddings that shaped the questions we ask</h2>
            <p className="mt-5 text-lg leading-8 text-[#4d403a]">Mini planned these three multi-day family celebrations in Mexico, including written satvik and Jain catering confirmations. Each one helped shape the careful, family-first approach she uses today.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {familyWeddings.map(([venue, detail]) => (
              <article key={venue} className="rounded-2xl border border-[#d9cfbf] bg-white p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">Family wedding · Mexico</p>
                <h3 className="mt-3 font-serif text-2xl font-semibold">{venue}</h3>
                <p className="mt-4 font-semibold text-[#5e4a40]">{detail}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div className="rounded-2xl border border-[#e6dfd5] bg-[#f4eee4] p-8 sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7a6841]">How the sourcing service started</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold">A family wedding led to the first custom-outfit request</h2>
            <p className="mt-5 text-lg leading-8 text-[#4d403a]">Before CeremonyVerse launched, Mini coordinated custom outfits for her son&apos;s wedding. After seeing the completed looks, another couple asked her to help organize their custom outfits. That experience helped shape her approach to India sourcing today.</p>
            <Link href="/buy-indian-wedding-outfits-from-india/" className="mt-7 inline-flex rounded-full border border-[#7a6841] px-7 py-3 font-semibold text-[#7a6841]">Explore India Outfit Sourcing</Link>
          </div>
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#7a6841]">Current destination focus</p>
            <h2 className="font-serif text-4xl font-semibold sm:text-5xl">Destination planning across Mexico, Jamaica, and Punta Cana</h2>
            <div className="mt-6 space-y-5 text-lg leading-8 text-[#4d403a]">
              <p>CeremonyVerse supports Gujarati and Hindu destination weddings across Mexico, Jamaica, and Punta Cana. CeremonyVerse is the family-facing point of contact for cultural requirements, approvals, guest organization, logistics oversight, transparency, and optional India outfit sourcing.</p>
              <p>The contracted destination team handles the selected local planning, vendor coordination, negotiations, and on-site execution. The private proposal identifies each party&apos;s responsibilities, fees, outside costs, approvals, payment handling, and exclusions before paid work.</p>
              <p>Families can work with CeremonyVerse from anywhere in the United States or Canada. CeremonyVerse does not independently sell rooms, flights, transfers, or travel insurance; those services remain with the applicable resort or qualified provider.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="wedding-planning-team" className="scroll-mt-40 bg-white px-6 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#7a6841]">Meet Your Wedding Planning Team</p>
            <h2 className="font-serif text-4xl font-semibold sm:text-5xl">One family-facing planner, one contracted on-site team in Mexico</h2>
            <p className="mt-5 text-lg leading-8 text-[#4d403a]">
              You always know who is responsible for what. Mini leads your planning from Philadelphia; a contracted
              local team executes the agreed scope on site in Mexico; the resort and your vendors remain responsible
              for their own contracts and delivery.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <article className="rounded-2xl border border-[#e6dfd5] bg-[#faf8f5] p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">Founder &amp; family-facing planner</p>
              <h3 className="mt-3 font-serif text-3xl font-semibold">Bhamini (Mini) Patel</h3>
              <ul className="mt-5 space-y-3 leading-7 text-[#4d403a]">
                <li>• <strong>Philadelphia-based</strong>, working in English &amp; Gujarati with families across the United States and Canada.</li>
                <li>• <strong>30+ years of multi-site operations experience</strong> — the logistics discipline behind the timelines, guest coordination, and written approvals she runs for every family.</li>
                <li>• <strong>3 documented family destination weddings in Mexico:</strong> Hard Rock Hotel Cancún (2019), Generations Riviera Maya (February 2023), and Royalton (2024) — including written satvik and Jain catering confirmations.</li>
                <li>• <strong>Registered Seller of Travel</strong> via OutsideAgents.com / A.S.A.P. Cruises Inc.: Florida FST ST15578 · California 2090937-50 · Washington 603189022.</li>
              </ul>
              <p className="mt-5 leading-7 text-[#4d403a]">
                Mini is your single point of contact for resort-proposal questions, the cultural brief, event
                timelines, family and guest coordination, and approvals.{" "}
                <Link href="/about/mini/" className="font-semibold text-[#7a6841] underline underline-offset-4">Read Mini&rsquo;s full story →</Link>
              </p>
            </article>

            <article className="rounded-2xl border border-[#e6dfd5] bg-[#faf8f5] p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#7a6841]">On-site execution in Mexico</p>
              <h3 className="mt-3 font-serif text-3xl font-semibold">Contracted On-Site Mexico Execution Team</h3>
              <p className="mt-5 leading-7 text-[#4d403a]">
                The contracted local team that handles the agreed local planning and runs your events on site in
                Mexico under CeremonyVerse&rsquo;s written scope. This team&rsquo;s company identity, photographs, and
                portfolio are not published here until written permission is confirmed; your private written proposal
                defines exactly which on-site responsibilities are contracted for your wedding.
              </p>
              <ul className="mt-5 space-y-3 leading-7 text-[#4d403a]">
                <li>• Local vendor coordination within the contracted scope</li>
                <li>• On-site event execution and day-of problem handling within that scope</li>
                <li>• Resort liaison on the ground for the agreed event-day logistics</li>
              </ul>
            </article>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-[#e6dfd5] bg-white p-8">
              <h3 className="font-serif text-2xl font-semibold">Responsibilities split</h3>
              <ul className="mt-4 space-y-4 leading-7 text-[#4d403a]">
                <li><strong className="text-[#1f1f1f]">Mini / CeremonyVerse (remote, Philadelphia):</strong> family-facing planning, resort-proposal and contract questions, cultural brief, timelines, guest and family coordination, approvals, and remote oversight during wedding week.</li>
                <li><strong className="text-[#1f1f1f]">Contracted On-Site Mexico Execution Team:</strong> the local and on-site work assigned in your written proposal — local coordination and event-day execution in Mexico.</li>
                <li><strong className="text-[#1f1f1f]">Resort &amp; vendors:</strong> their own contracts, rooms and event delivery, staffing, safety, and terms. CeremonyVerse coordinates questions and documentation; it does not override their decisions.</li>
                <li><strong className="text-[#1f1f1f]">Your family:</strong> approvals, guest information, and payments owed directly to providers under their terms.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-[#e6dfd5] bg-white p-8">
              <h3 className="font-serif text-2xl font-semibold">Communication cadence &amp; attendance model</h3>
              <ul className="mt-4 space-y-4 leading-7 text-[#4d403a]">
                <li><strong className="text-[#1f1f1f]">One contact, written record:</strong> all planning decisions and approvals are consolidated through Mini, with replies within 24 hours.</li>
                <li><strong className="text-[#1f1f1f]">Cadence by package:</strong> meeting and update rhythm follows your selected package and is written into your proposal — for example, Full Planning &amp; Design includes structured weekly progress meetings and updates.</li>
                <li><strong className="text-[#1f1f1f]">Standard attendance:</strong> the Mexico team is on site for your contracted events; Bhamini oversees remotely as your family-facing planner.</li>
                <li><strong className="text-[#1f1f1f]">Optional travel add-on:</strong> Mini traveling on site is available only as an add-on defined in writing before signing, with its scope and travel/lodging cost stated separately — never assumed or included silently.</li>
              </ul>
            </div>
          </div>

          <div className="mt-6 rounded-2xl bg-[#1f1f1f] p-8 text-white sm:p-10">
            <h3 className="font-serif text-2xl font-semibold !text-white">If something goes wrong: the 3-tier escalation path</h3>
            <ol className="mt-5 grid gap-5 leading-7 text-white/80 lg:grid-cols-3">
              <li><strong className="block text-[#e8cf9d]">Tier 1 — On site, immediate</strong>The Contracted On-Site Mexico Execution Team handles event-day issues within the contracted scope, in the room, as they happen.</li>
              <li><strong className="block text-[#e8cf9d]">Tier 2 — Mini, remote oversight</strong>Family decisions, scope changes, and resort/vendor questions that need a documented answer go to Mini, who confirms them in writing with the responsible provider.</li>
              <li><strong className="block text-[#e8cf9d]">Tier 3 — The responsible provider</strong>Matters under a resort, vendor, carrier, or authority&rsquo;s own contract and control stay with that provider; CeremonyVerse documents the issue and follows up, without claiming authority over their decisions.</li>
            </ol>
            <Link href="/schedule/?from=about-team" className="mt-8 inline-flex rounded-full bg-[#c5a059] px-7 py-3.5 text-sm font-semibold !text-[#1f1f1f]">Book Your Free 30-Minute Consultation</Link>
          </div>
        </div>
      </section>

      <section className="bg-[#1f1f1f] px-6 py-20 text-center text-white sm:py-24">
        <div className="mx-auto max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c5a059]">Before you sign</p>
          <h2 className="mt-3 font-serif text-4xl font-semibold !text-white sm:text-5xl">Inspect the process before relying on claims</h2>
          <p className="mt-5 text-lg leading-8 !text-white/75">Review public starting fees, the complete client journey, provider responsibilities, planning tools, and the private written scope before paid work begins.</p>
          <Link href="/how-it-works/" className="mt-8 inline-flex rounded-full bg-[#c5a059] px-7 py-3.5 text-sm font-semibold !text-[#1f1f1f]">Review the Complete Process</Link>
        </div>
      </section>

      <section className="bg-[#7a6841] px-6 py-20 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-4xl font-semibold sm:text-5xl">Tell us what your family needs</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-white/85">Share your destination, dates, guest count, ceremonies, budget scope, and whether India outfit sourcing is needed. The first 30-minute consultation is free.</p>
          <Link href="/schedule/?from=about-final" className="mt-8 inline-flex rounded-full bg-white px-8 py-4 text-sm font-semibold text-[#1f1f1f]">Schedule Free Consultation</Link>
        </div>
      </section>
    </main>
  )
}
