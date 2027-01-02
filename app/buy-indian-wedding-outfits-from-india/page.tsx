import Link from "next/link";
import Image from "next/image";
import { SeoNav } from "@/components/seo-nav"
import { buildMetadata, buildServiceSchema, buildBreadcrumb, buildFaqSchema, JsonLd } from "@/lib/seo";
import { buildCheckoutHref } from "@/lib/checkout-links";

export const metadata = buildMetadata({
  path: "/buy-indian-wedding-outfits-from-india/",
  title: "Indian Wedding Shopping Concierge for USA & Canada",
  description: "Coordinate Indian wedding outfits from India with vendor research, live or recorded item review, measurements, written approvals, inspection checkpoints, and USA or Canada delivery planning."
});

const serviceSchema = buildServiceSchema({
  name: "India-to-USA and Canada Wedding Shopping Concierge",
  description: "Documented Indian wedding outfit sourcing for couples and families in the United States and Canada, with vendor research, item evidence, measurements, approvals, inspection checkpoints, and delivery planning defined by the selected scope.",
  url: "/buy-indian-wedding-outfits-from-india/",
});

const breadcrumbSchema = buildBreadcrumb([
  { name: "Buy Indian Wedding Outfits", url: "/buy-indian-wedding-outfits-from-india/" },
]);

const sourcingFaqSchema = buildFaqSchema([
  {
    question: "How much does CeremonyVerse India wedding-outfit sourcing cost?",
    answer:
      "Published flat service fees are $150 USD for Groom Outfit Sourcing (one groom outfit), $200 USD for Bridal Lehenga Sourcing (one bridal lehenga with free jewelry recommendations), $799 USD for Guided Family Sourcing (bride, groom, parents, and two siblings), and $2,499 USD for Full Bridal Concierge (bride, groom, bridal party, and family for three events). Each tier is a flat sourcing/styling service fee only — garment cost is separate, paid direct to India at India prices. Stitching, shipping, insurance, customs duties, taxes, brokerage, and alterations are billed separately.",
  },
  {
    question: "Does CeremonyVerse charge a percentage markup on bridal lehengas or sherwanis?",
    answer: "No. CeremonyVerse charges a transparent flat USD service fee rather than a percentage of the garment price.",
  },
  {
    question: "Do you coordinate India wedding-outfit orders for both the United States and Canada?",
    answer:
      "Yes. All four sourcing tiers — $150 Groom Outfit Sourcing, $200 Bridal Lehenga Sourcing, $799 Guided Family Sourcing, and $2,499 Full Bridal Concierge — support families across the U.S. and Canada, including measurement coordination, live video review, written approvals, and carrier tracking.",
  },
]);


const sourcingHowToSchema = {
  "@context": "https://schema.org",
  "@type": "HowTo",
  name: "How to Source Bridal Lehengas & Family Outfits From India Without Sizing or Customs Surprises",
  totalTime: "P12W",
  step: [
    { "@type": "HowToStep", name: "Build the written garment brief", text: "Record each person, ceremony date, budget range, preferred colors, delivery country (USA or Canada), and responsibility for alterations, shipping, and duties." },
    { "@type": "HowToStep", name: "Capture 12+ measurements with seam allowance", text: "Record bust, under-bust, waist, hips, shoulder, blouse length, neck depths, armhole, sleeve, height, and skirt/dupatta dimensions. Request 2–3 inches of in-seam allowance in writing." },
    { "@type": "HowToStep", name: "Verify color and handwork on live video", text: "Review the actual garment or production-stage piece in natural light on live video before payment, documenting written remedy terms." },
    { "@type": "HowToStep", name: "Itemize shipping and HTS customs estimates", text: "Separate garment price, tailoring, express courier, insurance, and expected HTS code duties (or Canadian GST/HST) before approving dispatch." },
    { "@type": "HowToStep", name: "Plan a 12–16 week backward buffer", text: "Schedule backward from your first local fitting with 2–3 weeks for alterations and 1–2 weeks for customs variability." },
  ],
};

export default function BuyFromIndiaPage() {
  return (
    <main className="bg-[var(--cv-bg)]">
      <JsonLd id="schema-service" data={serviceSchema} />
      <JsonLd id="schema-breadcrumb" data={breadcrumbSchema} />
      <JsonLd id="schema-faq" data={sourcingFaqSchema} />
      <JsonLd id="schema-howto" data={sourcingHowToSchema} />
    
      <SeoNav />

      {/* HERO */}
      <section className="py-24 text-center px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold mb-6">
            Indian Wedding Shopping from India, Coordinated for USA &amp; Canada
          </h1><p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--cv-accent)]">Updated December 2026</p><div className="mx-auto mb-7 max-w-3xl rounded-2xl border border-[var(--cv-border)] bg-white p-6 text-left shadow-sm"><p className="text-sm leading-7 text-[var(--cv-ink)]">You can safely buy custom bridal lehengas, groom sherwanis, and family outfits directly from India without flying there by using live video shopping, documented measurements, pre-shipping video/photo checks, and tracked US/Canada delivery. CeremonyVerse&apos;s flat-fee India sourcing starts at $150 for a groom outfit, $200 for a bridal lehenga (with free jewelry recommendations), $799 for guided family sourcing, and $2,499 for full bridal concierge across three events (flat service fee only — garment cost is separate, paid direct to India at India prices; stitching, shipping, duties, and alterations billed separately).</p><p className="mt-3 text-sm leading-7 text-[var(--cv-muted)]"><span className="font-semibold text-[var(--cv-ink)]">Who this is for:</span> US and Canadian NRI couples, parents, and wedding parties who want custom-made Indian wedding attire from India with transparent pricing, written approvals, and a clear delivery timeline—without guessing which online vendor is legitimate.</p></div><div className="mb-7 flex flex-wrap items-center justify-center gap-3"><Link href="/schedule/?from=buy-from-india-hero" className="inline-flex items-center rounded-full bg-[var(--cv-accent)] px-7 py-3.5 text-sm font-semibold text-white no-underline hover:opacity-90 transition">Book a Free 30-Minute Consultation</Link><Link href="/pricing/#sourcing" className="inline-flex items-center rounded-full border border-[var(--cv-border)] bg-white px-7 py-3.5 text-sm font-semibold text-[var(--cv-ink)] no-underline hover:bg-[#faf8f5] transition">Compare Sourcing Packages</Link></div>

          <p className="text-[var(--cv-muted)] text-lg">
            For couples and families who want access to India-based options without managing every vendor, measurement, approval, shipment, and deadline alone.
          </p>
        </div>
      </section>

      <section className="px-6 pb-10" aria-label="India sourcing packages">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["$150", "Groom Outfit Sourcing"],
              ["$200", "Bridal Lehenga Sourcing", "+ Free Jewelry Recs"],
              ["$799", "Guided Family Sourcing"],
              ["$2,499", "Full Bridal Concierge"],
            ].map(([price, title, detail]) => (
              <Link key={price} href="/pricing/#sourcing" className="rounded-2xl border border-[var(--cv-border)] bg-white p-5 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <span className="block text-2xl font-semibold text-[var(--cv-accent)]">{price}</span>
                <span className="mt-2 block text-sm font-semibold text-[var(--cv-ink)]">{title}</span>
                {detail && <span className="mt-1 block text-xs text-[var(--cv-muted)]">{detail}</span>}
              </Link>
            ))}
          </div>
          <aside className="mt-5 flex flex-col gap-4 rounded-2xl border border-[var(--cv-border)] bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-semibold text-[var(--cv-ink)]">Want to browse curated styles right now?</h2>
              <p className="mt-1 text-sm leading-6 text-[var(--cv-muted)]">Not ready for custom India production? Browse ready-to-ship South Asian wedding looks and accessories at LuxeMia — our sister curated storefront.</p>
            </div>
            <a href="https://www.luxemia.shop?utm_source=ceremonyverse&utm_medium=sourcing_page&utm_campaign=outfit_bridge" target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center rounded-full bg-[var(--cv-accent)] px-5 py-3 text-sm font-semibold text-white no-underline hover:opacity-90">Explore LuxeMia →</a>
          </aside>
        </div>
      </section>

      <section className="px-6 pb-12">
        <figure className="mx-auto max-w-5xl overflow-hidden rounded-2xl border border-[var(--cv-border)] bg-white">
          <Image
            src="/images/proof/prior-outfit-wedding-party.webp"
            width={1536}
            height={1024}
            sizes="(max-width: 1072px) calc(100vw - 48px), 1024px"
            unoptimized
            className="h-auto w-full"
            alt="Real Indian wedding party in coordinated blue and gold outfits with the couple in ceremonial attire"
          />
          <figcaption className="p-5 text-sm text-[var(--cv-muted)]">
            A real wedding-party example: coordinated outfits share a color story without requiring identical garments.
          </figcaption>
        </figure>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-5xl mx-auto space-y-6">

          <h2 className="text-3xl font-semibold">
            The Problem This Service Solves
          </h2>

          <p className="text-[var(--cv-muted)]">
            Remote wedding shopping often scatters decisions across WhatsApp messages, screenshots, relatives, vendors, tailors, and carriers. Important details can be lost: which item was approved, whose measurements are current, what customization was promised, what remains unpaid, and who handles a problem.
          </p>

          <p className="text-[var(--cv-muted)]">
            CeremonyVerse creates one documented process. Local boutiques and India-based vendors still differ in inventory, customization, costs, fitting options, return terms, and lead times; the goal is to compare complete written options, not assume one source is always better.
          </p>

        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-semibold mb-10 text-center">
            Who It Is For and What Can Be Coordinated
          </h2>

          <div className="grid md:grid-cols-2 gap-6">

            <div className="bg-white border border-[var(--cv-border)] rounded-2xl p-6">
              <h3 className="font-semibold mb-2">Bridal Lehengas</h3>
              <p className="text-[var(--cv-muted)]">
                Research ready-made or made-to-order options, record design and customization details, and keep approval evidence before an order is placed.
              </p>
            </div>

            <div className="bg-white border border-[var(--cv-border)] rounded-2xl p-6">
              <h3 className="font-semibold mb-2">Sherwanis & Groom Outfits</h3>
              <p className="text-[var(--cv-muted)]">
                Coordinate the groom&apos;s measurements, approved style, accessories, vendor responsibilities, and alteration buffer.
              </p>
            </div>

            <div className="bg-white border border-[var(--cv-border)] rounded-2xl p-6">
              <h3 className="font-semibold mb-2">Bridesmaids & Groomsmen</h3>
              <p className="text-[var(--cv-muted)]">
                Manage individual records for a coordinated group while documenting acceptable color, fabric, and handmade variation.
              </p>
            </div>

            <div className="bg-white border border-[var(--cv-border)] rounded-2xl p-6">
              <h3 className="font-semibold mb-2">Accessories & Jewelry</h3>
              <p className="text-[var(--cv-muted)]">
                Add approved finishing pieces when the item, vendor, shipping method, and destination rules can be responsibly reviewed.
              </p>
            </div>

          </div>
        </div>
      </section>

      <section className="py-16 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-10">The Documented Sourcing Process</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              ["1. Build the brief", "Record each person, event, item, budget range, deadline, measurements, preferred colors, customization, and acceptable alternatives."],
              ["2. Compare available options", "Review vendor identity, current item media or an eligible live session, written price components, stated lead time, customization terms, and available remedy terms."],
              ["3. Approve before payment", "The client approves the item and documented specifications. The written scope identifies who receives payment, what is refundable, and which changes may create added cost or time."],
              ["4. Track production and changes", "Maintain dated measurement and approval records. Any vendor-proposed substitution, material change, or missed milestone is returned to the client for a decision."],
              ["5. Review before shipping", "When the selected tier, vendor, and item allow it, compare the completed item with the approved references through current photos, video, or a live review. This is an evidence checkpoint, not a guarantee of fit or workmanship."],
              ["6. Plan delivery and alterations", "Document the carrier, tracking, declared shipment details, estimated customs responsibility, insurance options, claim owner, delivery buffer, and a local alteration plan where appropriate."],
            ].map(([title, text]) => (
              <article key={title} className="border border-[var(--cv-border)] rounded-2xl p-6 bg-[var(--cv-bg)]">
                <h3 className="font-semibold mb-2">{title}</h3>
                <p className="text-[var(--cv-muted)]">{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-6">
          <article className="bg-white border border-[var(--cv-border)] rounded-2xl p-7">
            <h2 className="text-2xl font-semibold mb-4">What CeremonyVerse Coordinates</h2>
            <ul className="space-y-3 text-[var(--cv-muted)]">
              <li>• The brief, vendor research, comparison record, and decision checklist.</li>
              <li>• Measurement records and written item approvals within the selected tier.</li>
              <li>• Eligible live or recorded item review and available pre-shipping evidence.</li>
              <li>• Status follow-up, shipment planning, tracking handoff, and problem documentation.</li>
            </ul>
          </article>
          <article className="bg-white border border-[var(--cv-border)] rounded-2xl p-7">
            <h2 className="text-2xl font-semibold mb-4">What Is Separate or Not Controlled</h2>
            <ul className="space-y-3 text-[var(--cv-muted)]">
              <li>• Product, tailoring, shipping, insurance, duty, tax, and local alteration costs unless a written quote states otherwise.</li>
              <li>• Vendor workmanship, handmade variation, exact screen-to-fabric color, carrier dates, customs decisions, and final fit.</li>
              <li>• Returns, refunds, remakes, or change requests beyond the selected vendor&apos;s written terms.</li>
              <li>• A fixed universal delivery promise. Timing is built backward from the event after the actual item and vendor are known.</li>
            </ul>
          </article>
        </div>
      </section>

      <section className="py-16 px-6" aria-label="Shopping independently versus with CeremonyVerse">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-4">Shopping Independently vs. With CeremonyVerse</h2>
          <p className="text-[var(--cv-muted)] text-center max-w-3xl mx-auto mb-10">
            You can buy directly from India on your own — many families do. The difference is who does the documented
            coordination work, and how the costs are separated. Every CeremonyVerse tier is a flat sourcing/styling
            service fee only — garment cost is separate, paid direct to India at India prices.
          </p>
          <div className="overflow-x-auto rounded-2xl border border-[var(--cv-border)] bg-white">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm leading-6">
              <thead>
                <tr>
                  <th scope="col" className="p-4 font-semibold text-[var(--cv-ink)]">Step</th>
                  <th scope="col" className="p-4 font-semibold text-[var(--cv-ink)]">Shopping Independently</th>
                  <th scope="col" className="p-4 font-semibold text-white bg-[var(--cv-accent)]">With CeremonyVerse</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--cv-border)]">
                {[
                  ["Vendor research", "You find, message, and compare India vendors yourself, across time zones and languages.", "Documented vendor research within your selected tier, with a written comparison record."],
                  ["Measurements", "You collect and send measurements yourself; inconsistent records are easy to lose in chat threads.", "Measurement coordination with written records and approvals on file for each person in scope."],
                  ["Item review", "Screenshots and catalog photos, with no scheduled live check of the actual piece.", "Live or recorded item review when the vendor and item allow, documented before payment."],
                  ["Approvals & order record", "Decisions scattered across messages, relatives, and tailors.", "One written brief and written approvals identifying the approved item, specifications, and price components."],
                  ["Pre-shipping check", "No checkpoint unless you arrange one with the vendor.", "Available pre-shipping photo/video review against the approved reference — an evidence checkpoint, not a guarantee of fit or workmanship."],
                  ["Shipping & customs", "You arrange the courier, tracking, and customs paperwork yourself.", "Shipping-document and tracking support within scope. Carrier timing and customs decisions remain with the carrier and authorities."],
                  ["What you pay", "Garment, stitching, shipping, duties, and alterations — all arranged and paid by you.", "Flat CeremonyVerse service fee only ($150 / $200 / $799 / $2,499). Garment cost is paid direct to India at India prices; stitching, shipping, customs, taxes, brokerage, and alterations are itemized separately."],
                ].map(([step, independent, withCv]) => (
                  <tr key={step}>
                    <th scope="row" className="p-4 font-semibold text-[var(--cv-ink)]">{step}</th>
                    <td className="p-4 text-[var(--cv-muted)]">{independent}</td>
                    <td className="p-4 text-[var(--cv-muted)] bg-[#faf8f5]">{withCv}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-center text-sm leading-6 text-[var(--cv-muted)]">
            CeremonyVerse does not guarantee third-party fit, workmanship, handmade color variation, carrier delivery
            dates, or customs decisions — those remain with the vendor, tailor, carrier, and authorities named in your
            written scope.
          </p>
        </div>
      </section>

      <section className="px-6 py-8">
        <div className="max-w-6xl mx-auto rounded-2xl border border-[var(--cv-border)] bg-white p-6 sm:p-7">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--cv-accent)]">Proof &amp; trust</p>
              <h3 className="mt-2 text-xl font-semibold">Founder experience, independent reviews</h3>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--cv-muted)]">
                Photos show Mini&apos;s three family destination weddings in Mexico — the origin of CeremonyVerse. They are not client projects. Client case studies will be added only with written permission. Until then, see our independent profile and book a free 30-minute consultation — replies within 24 hours.
              </p>
            </div>
            <a href="https://www.trustpilot.com/review/ceremonyverse.com" target="_blank" rel="noopener noreferrer" className="inline-flex shrink-0 items-center justify-center rounded-full bg-[var(--cv-accent)] px-6 py-3 text-sm font-semibold text-white">
              Read independent reviews on Trustpilot →
            </a>
          </div>
        </div>
      </section>

      {/* Contextual guides for the 5 decisions GSC shows as "Crawled - currently not indexed" */}
      <section className="py-16 px-6 bg-[var(--cv-bg)]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-semibold text-center mb-4">Five guides families review before ordering from India</h2>
          <p className="text-[var(--cv-muted)] text-center max-w-3xl mx-auto mb-10">
            These answer the specific cost, customs, and style questions U.S. and Canadian NRI families ask before paying a vendor. Reading them first shortens the consultation and keeps your comparison anchored in written scope and documented approvals — the same evidence checkpoints described above.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <article className="bg-white border border-[var(--cv-border)] rounded-2xl p-6">
              <h3 className="font-semibold mb-2">Bridal lehenga buying guide</h3>
              <p className="text-[var(--cv-muted)] mb-3">
                How to research, verify through live review when available, and approve a made-to-order bridal lehenga when you cannot visit the boutique in person — including written specs and pre-shipping evidence.
              </p>
              <Link href="/blog/how-to-buy-bridal-lehenga-from-india-usa/" className="font-semibold text-[var(--cv-accent)] underline underline-offset-4">
                Read the bridal lehenga guide →
              </Link>
            </article>
            <article className="bg-white border border-[var(--cv-border)] rounded-2xl p-6">
              <h3 className="font-semibold mb-2">Gujarati wedding outfit guide</h3>
              <p className="text-[var(--cv-muted)] mb-3">
                What the bride, groom, and extended family wear for Garba, Pithi, Mandap, and Reception — and how to coordinate colors, fabrics, and ceremony requirements across a large family order without assuming one template fits all.
              </p>
              <Link href="/blog/gujarati-wedding-outfit-guide/" className="font-semibold text-[var(--cv-accent)] underline underline-offset-4">
                See the Gujarati outfit guide →
              </Link>
            </article>
            <article className="bg-white border border-[var(--cv-border)] rounded-2xl p-6">
              <h3 className="font-semibold mb-2">Shipping, customs duties &amp; delivery</h3>
              <p className="text-[var(--cv-muted)] mb-3">
                How U.S. customs duties, DHL/FedEx timelines, declared values, and delivery buffers work when wedding outfits ship from India to California — and who controls clearance timing.
              </p>
              <Link href="/blog/shipping-indian-wedding-outfits-usa-customs-duties/" className="font-semibold text-[var(--cv-accent)] underline underline-offset-4">
                Learn about shipping &amp; customs →
              </Link>
            </article>
            <article className="bg-white border border-[var(--cv-border)] rounded-2xl p-6">
              <h3 className="font-semibold mb-2">2026 U.S. tariffs on Indian wedding outfits</h3>
              <p className="text-[var(--cv-muted)] mb-3">
                What the 2026 tariff and import-duty updates mean for bulk family orders shipped from India, with CBP-sourced context and why landed-cost estimates are itemized rather than promised.
              </p>
              <Link href="/blog/us-tariffs-indian-wedding-outfits-2026/" className="font-semibold text-[var(--cv-accent)] underline underline-offset-4">
                Read the 2026 tariff guide →
              </Link>
            </article>
            <article className="bg-white border border-[var(--cv-border)] rounded-2xl p-6 md:col-span-2 md:mx-auto md:max-w-xl">
              <h3 className="font-semibold mb-2">Kanchipuram silk sarees — authenticity in the U.S.</h3>
              <p className="text-[var(--cv-muted)] mb-3">
                How to evaluate Silk Mark documentation, zari and fiber claims, and delivery terms when sourcing authentic Kanchipuram sarees from India for mothers and elders — the same verification mindset applied to the core sourcing service.
              </p>
              <Link href="/blog/how-to-buy-authentic-kanchipuram-silk-sarees-online-usa/" className="font-semibold text-[var(--cv-accent)] underline underline-offset-4">
                See the Kanchipuram authenticity guide →
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* Related outfit pages */}
      <section className="py-12 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm uppercase tracking-[0.18em] text-[var(--cv-accent)] font-semibold mb-4">
            Related outfit pages
          </p>
          <div className="flex flex-wrap gap-2.5 justify-center">
            <Link href="/blog/how-to-buy-bridal-lehenga-from-india-usa/" className="bg-white border border-[var(--cv-border)] rounded-full px-4 py-2 text-sm text-[var(--cv-body)] no-underline hover:border-[var(--cv-accent)]">Bridal Lehengas</Link>
            <Link href="/blog/gujarati-wedding-outfit-guide/" className="bg-white border border-[var(--cv-border)] rounded-full px-4 py-2 text-sm text-[var(--cv-body)] no-underline hover:border-[var(--cv-accent)]">Gujarati Outfits</Link>
            <Link href="/blog/shipping-indian-wedding-outfits-usa-customs-duties/" className="bg-white border border-[var(--cv-border)] rounded-full px-4 py-2 text-sm text-[var(--cv-body)] no-underline hover:border-[var(--cv-accent)]">Shipping &amp; Customs</Link>
            <Link href="/blog/us-tariffs-indian-wedding-outfits-2026/" className="bg-white border border-[var(--cv-border)] rounded-full px-4 py-2 text-sm text-[var(--cv-body)] no-underline hover:border-[var(--cv-accent)]">2026 Tariffs</Link>
            <Link href="/blog/how-to-buy-authentic-kanchipuram-silk-sarees-online-usa/" className="bg-white border border-[var(--cv-border)] rounded-full px-4 py-2 text-sm text-[var(--cv-body)] no-underline hover:border-[var(--cv-accent)]">Kanchipuram Sarees</Link>
            <Link href="/blog/how-to-buy-sherwani-from-india-usa/" className="bg-white border border-[var(--cv-border)] rounded-full px-4 py-2 text-sm text-[var(--cv-body)] no-underline hover:border-[var(--cv-accent)]">Groom Sherwanis</Link>
            <Link href="/bridesmaid-and-family-outfits-from-india/" className="bg-white border border-[var(--cv-border)] rounded-full px-4 py-2 text-sm text-[var(--cv-body)] no-underline hover:border-[var(--cv-accent)]">Bridesmaid Outfits</Link>
            <Link href="/baraat-outfits-usa/" className="bg-white border border-[var(--cv-border)] rounded-full px-4 py-2 text-sm text-[var(--cv-body)] no-underline hover:border-[var(--cv-accent)]">Baraat Outfits</Link>
            <Link href="/sangeet-outfits-usa/" className="bg-white border border-[var(--cv-border)] rounded-full px-4 py-2 text-sm text-[var(--cv-body)] no-underline hover:border-[var(--cv-accent)]">Sangeet Outfits</Link>
            <Link href="/mehndi-outfits-usa/" className="bg-white border border-[var(--cv-border)] rounded-full px-4 py-2 text-sm text-[var(--cv-body)] no-underline hover:border-[var(--cv-accent)]">Mehndi Outfits</Link>
            <Link href="/how-it-works/" className="bg-white border border-[var(--cv-border)] rounded-full px-4 py-2 text-sm text-[var(--cv-body)] no-underline hover:border-[var(--cv-accent)]">How It Works</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center px-6">
        <div className="max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--cv-accent)] mb-2">
            India Sourcing From $150
          </p>
          <h2 className="text-3xl font-semibold mb-4">
            Skip overpriced US boutiques—shop live in India with written sizing &amp; shipping support
          </h2>

          <p className="text-[var(--cv-muted)] mb-6">
            Start with $150 Groom Outfit Sourcing or $200 Bridal Lehenga Sourcing (+ free jewelry recommendations), or use a documented full-family sourcing scope without requiring an international shopping trip.
          </p>
          <div className="mx-auto mb-6 max-w-2xl rounded-2xl border border-[var(--cv-border)] bg-white p-5 text-left" data-onboarding-flow="india-sourcing">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--cv-accent)]">3-step instant onboarding ($150 &amp; $200 tiers)</p>
            <ol className="mt-3 grid gap-3 text-sm leading-6 text-[var(--cv-muted)] sm:grid-cols-3">
              <li><strong className="text-[var(--cv-ink)]">1. Pay / Reserve Spot:</strong> Complete Stripe checkout for your selected tier.</li>
              <li><strong className="text-[var(--cv-ink)]">2. Share Outfit Inspiration:</strong> Send photos, budget, &amp; dates via email or WhatsApp.</li>
              <li><strong className="text-[var(--cv-ink)]">3. 48-Hour Kickoff:</strong> Written brief &amp; live shopping dates confirmed.</li>
            </ol>
            <p className="mt-3 text-xs leading-5 text-[var(--cv-muted)]">Prefer a free call first? Instant calendar confirmation on Google Calendar · Replies within 24 hours · bhamini@ceremonyverse.com · WhatsApp +1 (215) 341-9990</p>
          </div>

          <div className="flex flex-col items-center gap-3.5"><div className="flex flex-wrap items-center justify-center gap-3"><a href="https://buy.stripe.com/28E4gydiiaKv7s10TveUU07" target="_blank" rel="noopener noreferrer" className="inline-flex items-center bg-[var(--cv-accent)] text-white px-7 py-3.5 rounded-full font-semibold hover:opacity-90 transition">Start Now — Reserve Spot ($150 Groom)</a><a href="https://buy.stripe.com/6oUeVcguu7yj27H6dPeUU06" target="_blank" rel="noopener noreferrer" className="inline-flex items-center bg-[var(--cv-accent)] text-white px-7 py-3.5 rounded-full font-semibold hover:opacity-90 transition">Start Now — Reserve Spot ($200 Bridal)</a><a href={buildCheckoutHref("f799", "buy-from-india-guided-sourcing")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center border border-[var(--cv-accent)] bg-white text-[var(--cv-accent)] px-7 py-3.5 rounded-full font-semibold hover:opacity-90 transition">Get Guided Family Sourcing — $799</a><a href={buildCheckoutHref("f2499", "buy-from-india-full-bridal-concierge")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center border border-[var(--cv-accent)] bg-white text-[var(--cv-accent)] px-7 py-3.5 rounded-full font-semibold hover:opacity-90 transition">Get Full Bridal Concierge — $2,499</a></div>
            <Link href="/schedule/?from=sourcing-page" className="inline-flex items-center border border-[var(--cv-border)] bg-white text-[var(--cv-ink)] px-8 py-3.5 rounded-full text-[17px] font-semibold no-underline">
              Book Free 30-Minute Consultation
            </Link>
            <a href="https://wa.me/12153419990" className="text-[17px] text-[var(--cv-body)] no-underline">
              WhatsApp: +1 (215) 341-9990 — replies within 24 hours
            </a>
          </div>
        </div>
      </section>

    </main>
  )
}
