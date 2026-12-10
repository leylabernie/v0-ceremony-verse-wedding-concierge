import { buildBreadcrumb, buildMetadata, JsonLd } from "@/lib/seo"
import PortalClient from "./portal-client"

export const metadata = buildMetadata({
  path: "/portal/",
  title: "CeremonyVerse Client Portal — Your Wedding Workspace",
  description:
    "Your secure South Asian destination wedding workspace: roadmap tracker, room-block audit, guest & transfer manifest, curated vendor directory, and 24-hour request hub.",
})

const breadcrumb = buildBreadcrumb([{ name: "Client Portal", url: "/portal/" }])

export default function PortalPage() {
  return (
    <main className="min-h-screen bg-[#faf8f5]">
      <JsonLd id="schema-breadcrumb" data={breadcrumb} />
      <PortalClient />
    </main>
  )
}
