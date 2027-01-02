import { DestinationLandingPage } from "@/components/destination-landing-page"
import { destinationPages } from "@/lib/destination-pages"
import StoryVideoEmbed from "@/components/StoryVideoEmbed"
import StoryVideoEmbed from "@/components/StoryVideoEmbed"
import { buildMetadata } from "@/lib/seo"

const data = destinationPages.cancun

export const metadata = buildMetadata({
  path: data.slug,
  title: "Indian Destination Wedding Cancún",
  description: data.description,
  image: "/images/sourcing/couple-mandap.webp",
})

export default function CancunIndianWeddingPage() {
  return <><DestinationLandingPage data={data} /><StoryVideoEmbed src="/videos/oceanfront-mandap.mp4" poster="/videos/oceanfront-mandap-poster.jpg" title="Oceanfront Mandap in Riviera Maya" description="Hindu wedding mandap overlooking turquoise water in Riviera Maya" /></>
}
