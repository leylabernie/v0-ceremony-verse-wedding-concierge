import { DestinationLandingPage } from "@/components/destination-landing-page"
import { hyattInclusiveCollection } from "@/lib/resort-pages"
import { buildMetadata } from "@/lib/seo"

const data = hyattInclusiveCollection

export const metadata = buildMetadata({
  path: data.slug,
  title: "Indian Weddings at Hyatt All-Inclusive Resorts (Dreams, Secrets, Ziva) | Costs & Rules",
  description:
    "Dreams, Secrets & Hyatt South Asian weddings: $12,295 Dulha & Dulhan package (79 guests), 75 room-night minimum, mandap, baraat & catering rules.",
  image: "/images/sourcing/couple-mandap.webp",
})

export default function HyattInclusiveCollectionIndianWeddingPage() {
  return <DestinationLandingPage data={data} />
}
