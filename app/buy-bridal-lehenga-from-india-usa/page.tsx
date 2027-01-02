import Link from "next/link";
import { SeoNav } from "@/components/seo-nav"
import { buildMetadata, buildServiceSchema, buildBreadcrumb, buildFaqSchema, JsonLd } from "@/lib/seo";

export const metadata = buildMetadata({
  path: "/buy-bridal-lehenga-from-india-usa/",
  title: "Buy Bridal Lehenga from India — USA & Canada",
  description: "Research a bridal lehenga from India with eligible live video review, guided measurements, written approvals, and delivery coordination across the USA and Canada.",
  keywords: "buy bridal lehenga from India USA, custom bridal lehenga NRI, bridal lehenga delivered to USA, Indian bridal lehenga online USA, NRI bride lehenga, affordable bridal lehenga India",
});

const serviceSchema = buildServiceSchema({
  name: "Bridal Lehenga Sourcing & Concierge",
  description: "Bridal lehenga research and sourcing from India with documented approvals, guided measurements, optional pre-shipping review, and delivery coordination across the United States and Canada.",
  url: "/buy-bridal-lehenga-from-india-usa/",
  offers: [
    { name: "Groom Outfit Sourcing", price: 150, description: "One groom outfit — outfit cost, stitching, and shipping are client responsibility." },
    { name: "Bridal Lehenga Sourcing", price: 200, description: "One bridal lehenga with free jewelry recommendations — lehenga cost, stitching, and shipping are client responsibility." },
    { name: "Guided Family Sourcing", price: 799, description: "Live video shopping sessions with India vendors for bride, groom, parents, and two siblings." },
    { name: "Full Bridal Concierge", price: 2499, description: "End-to-end sourcing coordination for bride, groom, bridal party, and family for three events." },
  ],
});

const breadcrumbSchema = buildBreadcrumb([
  { name: "Buy Bridal Lehenga from India", url: "/buy-bridal-lehenga-from-india-usa/" },
]);

const faqSchema = buildFaqSchema([
  {
    question: "How much does a bridal lehenga from India cost delivered to the USA or Canada?",
    answer: "Cost depends on fabric, handwork, customization, vendor, shipping, destination, and assessed import charges. CeremonyVerse separately itemizes the outfit, flat USD service tier, shipping, and customs estimate so you can compare landed quotes.",
  },
  {
    question: "How do I know the bridal lehenga I see online is the one I'll actually receive?",
    answer: "When the vendor and item allow live review, CeremonyVerse coordinates a video view of the available piece and documents the selected item, measurements, price, and written approval. Custom work and pre-shipping review follow the limits stated in the selected service scope; screen color and handmade details can vary.",
  },
  {
    question: "How long does it take to buy a bridal lehenga from India for delivery in the USA or Canada?",
    answer: "The planning range depends on the selected item, vendor workload, customization, approval timing, carrier, customs, and alteration buffer. The written quote records the current vendor estimate and shipping plan; begin early enough to allow for changes and a local fitting because no universal lead time is guaranteed.",
  },
  {
    question: "Could I owe import charges on a bridal lehenga ordered from India?",
    answer: "Yes. A U.S. shipment may be assessed duty or government and carrier charges. A Canadian shipment may be assessed duty, GST/HST, applicable provincial tax, and carrier brokerage or disbursement fees. The responsible authority and carrier determine final charges; the written quote separates current estimates from CeremonyVerse service fees.",
  },
  {
    question: "How do you handle sizing when I can't do in-person fittings?",
    answer: "We use the selected vendor's measurement chart and document the measurements, intended layers, heel height, and fit preferences that apply to the garment. Eligible made-to-measure garments include Fit Assurance with up to $150 toward local alterations after delivery, subject to the signed service terms.",
  },
  {
    question: "Can I coordinate my bridal lehenga with bridesmaid and family outfits from India?",
    answer: "Yes, when the selected service tier and written scope include those people and items. Full Bridal Concierge covers bride, groom, bridal party, and family for three events; larger groups require a separate private scope. Guided Family Sourcing covers bride, groom, parents, and two siblings; Groom Outfit Sourcing and Bridal Lehenga Sourcing are single-outfit tiers. CeremonyVerse can organize the shared palette, measurements, approvals, order details, and delivery responsibilities identified in that scope.",
  },
]);

export default function BridalLehengaPage() {
  return (
    <main className="bg-[var(--cv-bg)]">
      <JsonLd id="schema-service" data={serviceSchema} />
      <JsonLd id="schema-breadcrumb" data={breadcrumbSchema} />
      <JsonLd id="schema-faq" data={faqSchema} />
      <SeoNav />

      {/* HERO */}
      <section className="py-20 text-center px-6" style={{ background: "#2f2f2f", color: "#f8f6f2" }}>
        <div className="max-w-4xl mx-auto">
          <p className="text-xs tracking-widest uppercase font-medium mb-4" style={{ color: "#7a6841" }}>
            Bridal Lehenga Sourcing · India → USA &amp; Canada
          </p>
          <h1 className="text-4xl md:text-5xl font-semibold mb-6" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
            Buy a Bridal Lehenga from India — With USA &amp; Canada Delivery Coordination
          </h1>
          <p className="text-lg leading-relaxed max-w-2xl mx-auto" style={{ color: "#e8dfd2" }}>
            Research and source a bridal lehenga from India without making the shopping trip yourself.
            Eligible tiers include live video review, guided measurements, documented approvals,
            available pre-shipping checks, and tracked-delivery coordination across the United States and Canada.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact/?service=india&from=sourcing-page"
              className="inline-flex items-center px-8 py-3 rounded-full text-sm font-medium"
              style={{ background: "#7a6841", color: "#fff" }}
            >
              Request a Free 30-Minute Consultation
            </Link>
            <Link
              href="/how-it-works/"
              className="inline-flex items-center px-8 py-3 rounded-full text-sm font-medium border"
              style={{ borderColor: "#7a6841", color: "#f8f6f2" }}
            >
              See How It Works
            </Link>
          </div>
        </div>
      </section>

      {/* WHY BUY FROM INDIA */}
      <section className="py-20 px-6" style={{ background: "#faf8f5" }}>
        <div className="max-w-5xl mx-auto">
          <p className="text-xs tracking-widest uppercase font-medium mb-3 text-center" style={{ color: "var(--cv-accent)" }}>
            The Case for India
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold mb-6 text-center" style={{ color: "#1f1f1f", fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
            Compare India sourcing with North American boutiques
          </h2>
          <p className="text-center text-[#4d403a] mb-12 max-w-2xl mx-auto leading-relaxed">
            U.S. and Canadian boutiques and India-based sellers may offer different inventory, customization,
            pricing, lead times, fitting access, and return terms. Compare equivalent written scopes and landed costs before choosing.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-[#e6dfd5] rounded-2xl p-8">
              <h3 className="font-semibold text-xl mb-3" style={{ color: "#1f1f1f" }}>North American boutique option</h3>
              <ul className="space-y-2 text-[#4d403a] text-sm leading-relaxed">
                <li>• In-person access to the store&apos;s current inventory</li>
                <li>• Local fitting, alteration, payment, and return terms may be easier to review</li>
                <li>• Selection, customization, pricing, and lead time vary by boutique</li>
                <li>• Request a complete written quote for an equivalent comparison</li>
              </ul>
            </div>
            <div className="bg-white border border-[#e6dfd5] rounded-2xl p-8">
              <h3 className="font-semibold text-xl mb-3" style={{ color: "var(--cv-accent)" }}>India direct with CeremonyVerse</h3>
              <ul className="space-y-2 text-[#4d403a] text-sm leading-relaxed">
                <li>• Strongest stated working relationships in Surat and Delhi</li>
                <li>• Item-specific vendor quotes rather than a universal price range</li>
                <li>• Choose a transparent flat-fee CeremonyVerse sourcing tier</li>
                <li>• Customization depends on the selected vendor, item, and written scope</li>
                <li>• Live review may be available when the vendor and item allow it</li>
                <li>• $150 Groom Outfit Sourcing: one groom outfit; $200 Bridal Lehenga Sourcing: one bridal lehenga with free jewelry; $799 Guided Family Sourcing: bride, groom, parents, and two siblings; $2,499 Full Bridal Concierge: bride, groom, bridal party, and family for three events</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE SOURCE */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs tracking-widest uppercase font-medium mb-3 text-center" style={{ color: "var(--cv-accent)" }}>
            Bridal Lehenga Styles
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold mb-12 text-center" style={{ color: "#1f1f1f", fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
            Bridal lehenga options organized around your approved brief
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white border border-[#e6dfd5] rounded-2xl p-6">
              <h3 className="font-semibold mb-2" style={{ color: "#1f1f1f" }}>Zardozi bridal lehengas</h3>
              <p className="text-sm text-[#4d403a] leading-relaxed">
                Ask the selected vendor to document the technique, materials, coverage, construction,
                customization, and current quote for the exact option.
              </p>
            </div>
            <div className="bg-white border border-[#e6dfd5] rounded-2xl p-6">
              <h3 className="font-semibold mb-2" style={{ color: "#1f1f1f" }}>Gota Patti lehengas</h3>
              <p className="text-sm text-[#4d403a] leading-relaxed">
                Compare available appliqué options by materials, construction, weight, care,
                customization, vendor terms, and current written quote.
              </p>
            </div>
            <div className="bg-white border border-[#e6dfd5] rounded-2xl p-6">
              <h3 className="font-semibold mb-2" style={{ color: "#1f1f1f" }}>Sequin & mirror work</h3>
              <p className="text-sm text-[#4d403a] leading-relaxed">
                Compare available sequin and mirror-work options for the approved ceremony brief.
                Record the materials, coverage, finish, care, and vendor terms.
              </p>
            </div>
            <div className="bg-white border border-[#e6dfd5] rounded-2xl p-6">
              <h3 className="font-semibold mb-2" style={{ color: "#1f1f1f" }}>Resham thread embroidery</h3>
              <p className="text-sm text-[#4d403a] leading-relaxed">
                Request the exact thread, fiber, motif, coverage, weight, care, customization,
                and current vendor quote rather than relying on a category name.
              </p>
            </div>
            <div className="bg-white border border-[#e6dfd5] rounded-2xl p-6">
              <h3 className="font-semibold mb-2" style={{ color: "#1f1f1f" }}>Banarasi silk lehengas</h3>
              <p className="text-sm text-[#4d403a] leading-relaxed">
                Ask for the exact fiber, zari, weave, origin representation, construction,
                customization, and available item-specific evidence.
              </p>
            </div>
            <div className="bg-white border border-[#e6dfd5] rounded-2xl p-6">
              <h3 className="font-semibold mb-2" style={{ color: "#1f1f1f" }}>Original design direction</h3>
              <p className="text-sm text-[#4d403a] leading-relaxed">
                Use inspiration references to identify a silhouette, palette, material, and detail level
                for an original option without promising a copy of another designer&apos;s work.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR PROCESS */}
      <section className="py-20 px-6" style={{ background: "#faf8f5" }}>
        <div className="max-w-5xl mx-auto">
          <p className="text-xs tracking-widest uppercase font-medium mb-3 text-center" style={{ color: "var(--cv-accent)" }}>
            Our Process
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold mb-12 text-center" style={{ color: "#1f1f1f", fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
            How we source your bridal lehenga from India — step by step
          </h2>

          <div className="space-y-8">
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-semibold text-white" style={{ background: "var(--cv-accent)" }}>1</div>
              <div>
                <h3 className="font-semibold text-xl mb-2" style={{ color: "#1f1f1f" }}>Initial consultation</h3>
                <p className="text-[#4d403a] leading-relaxed">
                  We review your wedding date, ceremonies, color preferences, budget, and inspiration
                  references. We organize the requirements, decision points, and available service
                  options without treating one style as universally correct.
                </p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-semibold text-white" style={{ background: "var(--cv-accent)" }}>2</div>
              <div>
                <h3 className="font-semibold text-xl mb-2" style={{ color: "#1f1f1f" }}>Style discovery &amp; fabric shortlist</h3>
                <p className="text-[#4d403a] leading-relaxed">
                  Send inspiration references to communicate the silhouette, palette, material, and detail
                  level you want. The selected service scope states what research and vendor options are included.
                </p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-semibold text-white" style={{ background: "var(--cv-accent)" }}>3</div>
              <div>
                <h3 className="font-semibold text-xl mb-2" style={{ color: "#1f1f1f" }}>Live video shopping from India</h3>
                <p className="text-[#4d403a] leading-relaxed">
                  Join a live video session with our India team. See the actual fabrics draped, the
                  embroidery up close, the color in natural light. The exact piece you approve is
                  reserved with your name and order number — no bait-and-switch.
                </p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-semibold text-white" style={{ background: "var(--cv-accent)" }}>4</div>
              <div>
                <h3 className="font-semibold text-xl mb-2" style={{ color: "#1f1f1f" }}>Document measurements and customization</h3>
                <p className="text-[#4d403a] leading-relaxed">
                  CeremonyVerse helps record the measurements and customization details requested by
                  the selected vendor. The vendor&apos;s current production estimate, fitting assumptions,
                  alteration allowance, and approval deadlines are included in the written scope.
                </p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-semibold text-white" style={{ background: "var(--cv-accent)" }}>5</div>
              <div>
                <h3 className="font-semibold text-xl mb-2" style={{ color: "#1f1f1f" }}>Available pre-shipping review</h3>
                <p className="text-[#4d403a] leading-relaxed">
                  When included in the selected scope, available pre-shipping review can cover visible
                  embroidery, stitching, color against the approved reference, and recorded measurements.
                  The review method and its limits are documented before ordering.
                </p>
              </div>
            </div>
            <div className="flex gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center font-semibold text-white" style={{ background: "var(--cv-accent)" }}>6</div>
              <div>
                <h3 className="font-semibold text-xl mb-2" style={{ color: "#1f1f1f" }}>Tracked-delivery coordination across the USA and Canada</h3>
                <p className="text-[#4d403a] leading-relaxed">
                  The written quote identifies the carrier, available insurance, shipping documents,
                  customs responsibilities, estimated timing, and the party responsible for claims.
                  Carrier and customs dates are estimates, not guarantees.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-xs tracking-widest uppercase font-medium mb-3 text-center" style={{ color: "var(--cv-accent)" }}>
            Transparent Pricing
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold mb-12 text-center" style={{ color: "#1f1f1f", fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
            What a bridal lehenga from India actually costs (2026)
          </h2>

          <div className="overflow-x-auto mb-8">
            <table className="w-full text-sm border border-[#e6dfd5] rounded-xl overflow-hidden">
              <thead style={{ background: "#1f1f1f", color: "#f8f6f2" }}>
                <tr>
                  <th className="p-4 text-left">Cost component</th>
                  <th className="p-4 text-left">What affects it</th>
                  <th className="p-4 text-left">How it is quoted</th>
                </tr>
              </thead>
              <tbody className="bg-white">
                <tr className="border-t border-[#e6dfd5]">
                  <td className="p-4 font-semibold">Outfit</td>
                  <td className="p-4">Fabric, handwork, customization, quantity, and vendor</td>
                  <td className="p-4">Actual approved vendor price</td>
                </tr>
                <tr className="border-t border-[#e6dfd5]">
                  <td className="p-4 font-semibold">CeremonyVerse service</td>
                  <td className="p-4">Research, live shopping, order management, and party size</td>
                  <td className="p-4">$150, $200, $799, $2,499, or a written custom scope</td>
                </tr>
                <tr className="border-t border-[#e6dfd5]">
                  <td className="p-4 font-semibold">Shipping</td>
                  <td className="p-4">Weight, dimensions, value, destination, and carrier service</td>
                  <td className="p-4">Carrier estimate for the approved shipment</td>
                </tr>
                <tr className="border-t border-[#e6dfd5]">
                  <td className="p-4 font-semibold">Customs</td>
                  <td className="p-4">Classification, fiber, construction, origin, and declared value</td>
                  <td className="p-4">Estimate only; U.S. or Canadian authorities and the carrier make the final assessment</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#4d403a] text-center">
            Estimated shipping and import costs are itemized in your quote. Canadian estimates may include duty,
            GST/HST, applicable provincial tax, and carrier brokerage or disbursement fees. Final assessments depend on the destination, classification, fiber content, value, current rules, and carrier terms. <Link href="/planning-tools/" style={{ color: "var(--cv-accent)", textDecoration: "underline" }}>Build a landed-cost estimate →</Link>
          </p>
        </div>
      </section>

      {/* RISK REVERSAL */}
      <section className="py-20 px-6" style={{ background: "#faf8f5" }}>
        <div className="max-w-4xl mx-auto">
          <p className="text-xs tracking-widest uppercase font-medium mb-3 text-center" style={{ color: "var(--cv-accent)" }}>
            Risk Reversal
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold mb-12 text-center" style={{ color: "#1f1f1f", fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
            What can go wrong — and how we prevent it
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-white border border-[#e6dfd5] rounded-2xl p-6">
              <h3 className="font-semibold mb-3" style={{ color: "#1f1f1f" }}>Instagram vs. reality: fabric looks different</h3>
              <p className="text-sm text-[#4d403a] leading-relaxed">
                When live review is available, the item, fabric, embroidery, color reference, price,
                and next approval step are documented. Custom work and screen color require separate
                expectations because handmade details and displays can vary.
              </p>
            </div>
            <div className="bg-white border border-[#e6dfd5] rounded-2xl p-6">
              <h3 className="font-semibold mb-3" style={{ color: "#1f1f1f" }}>Fake vendors, stolen images, no accountability</h3>
              <p className="text-sm text-[#4d403a] leading-relaxed">
                CeremonyVerse documents the seller, item, price, payment terms, and available review
                before an approved order. Vendor selection and verification limits are explained in
                the written scope instead of relying on a social-media profile alone.
              </p>
            </div>
            <div className="bg-white border border-[#e6dfd5] rounded-2xl p-6">
              <h3 className="font-semibold mb-3" style={{ color: "#1f1f1f" }}>Sizing disaster: blouse misfitted</h3>
              <p className="text-sm text-[#4d403a] leading-relaxed">
                We coordinate the measurement process specified for the selected item. Eligible
                made-to-measure garments can include Fit Assurance with up to $150 toward local
                alterations after delivery, subject to the written service terms.
              </p>
            </div>
            <div className="bg-white border border-[#e6dfd5] rounded-2xl p-6">
              <h3 className="font-semibold mb-3" style={{ color: "#1f1f1f" }}>Logistics: customs, delays, damage</h3>
              <p className="text-sm text-[#4d403a] leading-relaxed">
                We handle shipping documentation, estimate customs costs based on the garment&apos;s
                classification, fiber content, and value, and insure shipments. Assessed duties are
                itemized and passed through transparently.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs tracking-widest uppercase font-medium mb-3 text-center" style={{ color: "var(--cv-accent)" }}>
            Common Questions
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold mb-12 text-center" style={{ color: "#1f1f1f", fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
            NRI brides ask us these questions most
          </h2>

          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-lg mb-2" style={{ color: "#1f1f1f" }}>How much does a bridal lehenga from India cost delivered to the USA or Canada?</h3>
              <p className="text-[#4d403a] leading-relaxed">
                Cost depends on fabric, handwork, customization, vendor, shipping, and any assessed
                duty. We separately itemize the outfit, flat service tier, shipping, and customs
                estimate so you can compare landed quotes.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2" style={{ color: "#1f1f1f" }}>How do I know the bridal lehenga I see online is the one I&apos;ll actually receive?</h3>
              <p className="text-[#4d403a] leading-relaxed">
                When the vendor and item allow live review, CeremonyVerse coordinates a video view of
                the available piece and documents the selected item, measurements, price, and written
                approval. Custom work and pre-shipping review follow the limits stated in the selected
                service scope; screen color and handmade details can vary.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2" style={{ color: "#1f1f1f" }}>How long does it take to buy a bridal lehenga from India for delivery in the USA or Canada?</h3>
              <p className="text-[#4d403a] leading-relaxed">
                The planning range depends on the selected item, vendor workload, customization,
                approval timing, carrier, customs, and alteration buffer. The written quote records
                the current vendor estimate and shipping plan; begin early enough to allow for changes
                and a local fitting because no universal lead time is guaranteed.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2" style={{ color: "#1f1f1f" }}>Could I owe import charges on a bridal lehenga ordered from India?</h3>
              <p className="text-[#4d403a] leading-relaxed">
                A U.S. shipment may be assessed duty or government and carrier charges. A Canadian shipment may be
                assessed duty, GST/HST, applicable provincial tax, and carrier brokerage or disbursement fees.
                The responsible authority and carrier determine final charges; the quote separates current estimates from our service fee.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2" style={{ color: "#1f1f1f" }}>How do you handle sizing when I can&apos;t do in-person fittings?</h3>
              <p className="text-[#4d403a] leading-relaxed">
                We use the selected vendor&apos;s measurement chart and document the measurements, intended layers,
                heel height, and fit preferences that apply to the garment. The tailor uses the approved measurements and item specifications;
                remote ordering cannot guarantee perfect fit. Eligible made-to-measure garments
                include Fit Assurance with up to $150 toward local alterations, subject to service terms.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2" style={{ color: "#1f1f1f" }}>Can I coordinate my bridal lehenga with bridesmaid and family outfits from India?</h3>
              <p className="text-[#4d403a] leading-relaxed">
                Yes, when the selected service tier and written scope include those people and items.
                Full Bridal Concierge covers bride, groom, bridal party, and family for three events; larger
                groups require a separate private scope with responsibilities and costs confirmed first.
              </p>
            </div>
          </div>

          <div className="text-center mt-10">
            <Link href="/faq/" className="text-sm font-medium" style={{ color: "var(--cv-accent)" }}>
              See all FAQ →
            </Link>
          </div>
        </div>
      </section>

      {/* Related outfit & ceremony pages */}
      <section className="py-16 px-6" style={{ background: "#faf8f5" }}>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs tracking-widest uppercase font-medium mb-3" style={{ color: "#7a6841" }}>
            Complete Your Wedding Wardrobe
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold mb-4" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif", color: "#1f1f1f" }}>
            Coordinate in-scope outfits through one documented process
          </h2>
          <p className="text-base mb-8" style={{ color: "#4d403a" }}>
            From the bride&apos;s lehenga to the groom&apos;s sherwani and in-scope family outfits, organize
            requirements, measurements, approvals, complete costs, and shipment responsibilities together.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link href="/blog/how-to-buy-sherwani-from-india-usa/" className="inline-flex items-center px-5 py-2 rounded-full text-sm font-medium" style={{ background: "#fff", border: "1px solid #e6dfd5", color: "#4d403a", textDecoration: "none" }}>Groom Sherwanis</Link>
            <Link href="/bridesmaid-and-family-outfits-from-india/" className="inline-flex items-center px-5 py-2 rounded-full text-sm font-medium" style={{ background: "#fff", border: "1px solid #e6dfd5", color: "#4d403a", textDecoration: "none" }}>Bridesmaid &amp; Family Outfits</Link>
            <Link href="/banarasi-silk-sarees-usa/" className="inline-flex items-center px-5 py-2 rounded-full text-sm font-medium" style={{ background: "#fff", border: "1px solid #e6dfd5", color: "#4d403a", textDecoration: "none" }}>Banarasi Silk Sarees</Link>
            <Link href="/kanchipuram-silk-sarees-usa/" className="inline-flex items-center px-5 py-2 rounded-full text-sm font-medium" style={{ background: "#fff", border: "1px solid #e6dfd5", color: "#4d403a", textDecoration: "none" }}>Kanchipuram Silk Sarees</Link>
            <Link href="/mehndi-outfits-usa/" className="inline-flex items-center px-5 py-2 rounded-full text-sm font-medium" style={{ background: "#fff", border: "1px solid #e6dfd5", color: "#4d403a", textDecoration: "none" }}>Mehndi Outfits</Link>
            <Link href="/sangeet-outfits-usa/" className="inline-flex items-center px-5 py-2 rounded-full text-sm font-medium" style={{ background: "#fff", border: "1px solid #e6dfd5", color: "#4d403a", textDecoration: "none" }}>Sangeet Outfits</Link>
            <Link href="/reception-outfits-usa/" className="inline-flex items-center px-5 py-2 rounded-full text-sm font-medium" style={{ background: "#fff", border: "1px solid #e6dfd5", color: "#4d403a", textDecoration: "none" }}>Reception Outfits</Link>
            <Link href="/how-it-works/" className="inline-flex items-center px-5 py-2 rounded-full text-sm font-medium" style={{ background: "#fff", border: "1px solid #e6dfd5", color: "#4d403a", textDecoration: "none" }}>How It Works</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center px-6" style={{ background: "#1f1f1f", color: "#f8f6f2" }}>
        <div className="max-w-2xl mx-auto">
          <p className="text-xs tracking-widest uppercase font-medium mb-4" style={{ color: "#7a6841" }}>
            Start Your Bridal Lehenga Journey
          </p>
          <h2 className="text-3xl md:text-4xl font-semibold mb-6" style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
            Book a free 30-minute consultation
          </h2>
          <p className="text-[#e8dfd2] mb-2 leading-relaxed">
            Tell us about your wedding date, ceremonies, and vision. We&apos;ll recommend the right
            sourcing tier for you and show you real lehengas from our India partners.
          </p>
          <p className="text-sm mb-8" style={{ color: "#7a6841" }}>
            Custom bridal orders need production, inspection, and shipping time — if your wedding is within the year, reach
            out now.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact/?service=india&from=sourcing-page"
              className="inline-flex items-center px-8 py-3 rounded-full text-sm font-medium"
              style={{ background: "#7a6841", color: "#fff" }}
            >
              Request a Free 30-Minute Consultation
            </Link>
            <a
              href="https://wa.me/12153419990?text=Hello%20CeremonyVerse!%20I%20want%20to%20talk%20about%20sourcing%20my%20bridal%20lehenga%20from%20India."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium border"
              style={{ borderColor: "#25D366", color: "#25D366" }}
            >
              Message on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
