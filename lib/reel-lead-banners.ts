import type { ToolLeadBannerProps } from "@/components/planning-tools/ToolLeadBanner"
import type { ReelId } from "@/lib/reels"

/**
 * Lead banners for the reel pages.
 *
 * A reel is a top-of-funnel asset: the viewer arrived from Instagram,
 * TikTok or a YouTube Short with one specific question. The banner on the
 * reel's page answers that question with a human, which is the moment the
 * viewer becomes a lead.
 *
 * The `from=` parameter on the schedule link is the attribution key. It
 * lands in the lead-capture payload, so the team can see which reel
 * produced the inquiry. Keep it in sync with `reel.id`.
 *
 * Tone rule: never sell. Name the question the reel raised, then offer a
 * free conversation about it.
 */
export const reelLeadBanners: Record<ReelId, ToolLeadBannerProps> = {
  r04: {
    badgeText: "ROOM BLOCK",
    title: "Working out which building your block sits in?",
    description:
      "The rate is the easy part. The building, the floor, the elevator, and which side of the family gets which rooms are what decide whether the block works. Bring your guest count and your resort's block terms to a free 30-minute call, and Mini will tell you which written answers you still need before you sign.",
    primaryCtaText: "Book a Free 30-Minute Call",
    primaryCtaHref: "/schedule/?from=reel-r04",
    secondaryCtaText: "Ask on WhatsApp",
    secondaryCtaHref:
      "https://api.whatsapp.com/send/?phone=12153419990&text=Hi%20Mini%2C%20I%20saw%20your%20room%20block%20reel%20and%20want%20to%20ask%20about%20the%20building%20and%20floor%20for%20my%20block.&type=phone_number&app_absent=0",
  },
  r02: {
    badgeText: "JAIN & SATVIK CATERING",
    title: "Booking a resort that has to feed Jain guests properly?",
    description:
      "Vegetarian is not the same as Jain, and at an all-inclusive resort the difference is decided by what you put in the contract and by when. Talk through your guest counts, your dietary requirements, and the deadlines you are already working to — on a free 30-minute call.",
    primaryCtaText: "Discuss Your Catering Requirements",
    primaryCtaHref: "/schedule/?from=reel-r02",
    secondaryCtaText: "Ask on WhatsApp",
    secondaryCtaHref:
      "https://api.whatsapp.com/send/?phone=12153419990&text=Hi%20Mini%2C%20I%20saw%20your%20Jain%20catering%20reel%20and%20want%20to%20ask%20about%20getting%20our%20dietary%20requirements%20in%20writing.&type=phone_number&app_absent=0",
  },
  r01: {
    badgeText: "BARAAT & EVENT LOGISTICS",
    title: "Planning a baraat, haldi, sangeet or vidai away from home?",
    description:
      "Each event asks the resort for something specific — a clear pathway, a lawn with shade, sound past 10 PM, power that is not shared with the kitchen. Bring your event list and the venue you are considering to a free call, and Mini will tell you which requirements to put in writing.",
    primaryCtaText: "Book a Free 30-Minute Call",
    primaryCtaHref: "/schedule/?from=reel-r01",
    secondaryCtaText: "Ask on WhatsApp",
    secondaryCtaHref:
      "https://api.whatsapp.com/send/?phone=12153419990&text=Hi%20Mini%2C%20I%20saw%20your%20baraat%20reel%20and%20want%20to%20ask%20about%20venue%20requirements%20for%20my%20events.&type=phone_number&app_absent=0",
  },
  r05: {
    badgeText: "HIDDEN COSTS",
    title: "Reviewing a resort proposal before you sign it?",
    description:
      "Vendor meals, vendor rooms, vendor passes, AV and decor — the line items that arrive after the contract is signed. On a free 30-minute call, Mini will help you list the questions you need answered in writing before the signature, not after the final invoice.",
    primaryCtaText: "Review Your Proposal Questions",
    primaryCtaHref: "/schedule/?from=reel-r05",
    secondaryCtaText: "Ask on WhatsApp",
    secondaryCtaHref:
      "https://api.whatsapp.com/send/?phone=12153419990&text=Hi%20Mini%2C%20I%20saw%20your%20hidden%20costs%20reel%20and%20want%20to%20ask%20about%20vendor%20fees%20in%20my%20resort%20proposal.&type=phone_number&app_absent=0",
  },
  r08: {
    badgeText: "FOR PARENTS",
    title: "Planning for parents who are not at the site visit?",
    description:
      "Shade for elders, a clear view of the havan, and the walk from the rooms — these are checked on a site visit, often by someone who cannot attend. Share what you know about the venue and your family on a free call, and Mini will tell you what to ask for and how to check it.",
    primaryCtaText: "Book a Free 30-Minute Call",
    primaryCtaHref: "/schedule/?from=reel-r08",
    secondaryCtaText: "Ask on WhatsApp",
    secondaryCtaHref:
      "https://api.whatsapp.com/send/?phone=12153419990&text=Hi%20Mini%2C%20I%20saw%20your%20reel%20about%20parents%20at%20the%20ceremony%20and%20want%20to%20ask%20what%20to%20check%20on%20the%20site%20visit.&type=phone_number&app_absent=0",
  },
  r07: {
    badgeText: "OUTFIT SOURCING",
    title: "Sourcing outfits from India for a wedding abroad?",
    description:
      "Measurements across time zones, fabric swatches, written approvals and a deadline that cannot slip. Tell Mini which events you need covered and when the deadline is, on a free 30-minute call, and you will get a straight answer about whether this fits.",
    primaryCtaText: "Talk to Mini About Sourcing",
    primaryCtaHref: "/schedule/?from=reel-r07",
    secondaryCtaText: "Ask on WhatsApp",
    secondaryCtaHref:
      "https://api.whatsapp.com/send/?phone=12153419990&text=Hi%20Mini%2C%20I%20saw%20your%20outfit%20coordination%20reel%20and%20want%20to%20talk%20about%20sourcing%20outfits%20from%20India.&type=phone_number&app_absent=0",
  },
  r06: {
    badgeText: "BRIDAL LEHENGA",
    title: "Ordering a bridal lehenga from India?",
    description:
      "Zardozi density, blouse stitching, skirt flare and border weight are all checkable on a live video call before you pay. Bring the boutique details and your timeline to a free call, and Mini will tell you what to check and what to write down.",
    primaryCtaText: "Talk to Mini Before You Order",
    primaryCtaHref: "/schedule/?from=reel-r06",
    secondaryCtaText: "Ask on WhatsApp",
    secondaryCtaHref:
      "https://api.whatsapp.com/send/?phone=12153419990&text=Hi%20Mini%2C%20I%20saw%20your%20lehenga%20reel%20and%20want%20to%20ask%20about%20sourcing%20a%20bridal%20lehenga%20from%20India.&type=phone_number&app_absent=0",
  },
  r03: {
    badgeText: "RESORT PROPOSAL",
    title: "Approving a mandap design before you sign the resort?",
    description:
      "Who provides the platform, what its maximum size and weight are, and whether your structure can be built on it — those answers change the design. Bring the proposal and the mandap drawings to a free call, and Mini will tell you what to ask in writing.",
    primaryCtaText: "Book a Free 30-Minute Call",
    primaryCtaHref: "/schedule/?from=reel-r03",
    secondaryCtaText: "Ask on WhatsApp",
    secondaryCtaHref:
      "https://api.whatsapp.com/send/?phone=12153419990&text=Hi%20Mini%2C%20I%20saw%20your%20mandap%20staging%20reel%20and%20want%20to%20ask%20about%20my%20resort%20proposal.&type=phone_number&app_absent=0",
  },
}
