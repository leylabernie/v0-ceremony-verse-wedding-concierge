/**
 * CeremonyVerse reel catalogue.
 *
 * Single source of truth for everything about a published reel:
 *  - the rendered media (public/reels/<slug>.mp4 + <slug>-cover.jpg)
 *  - the per-platform posting copy (Instagram, TikTok, YouTube Shorts)
 *  - the destination each CTA points at
 *  - the launch order
 *
 * The render script (scripts/reels/make_reels.py) owns the *visual* spec.
 * This module owns the *distribution* spec. They are kept in sync by the
 * `id` field, which both sides share.
 *
 * Voice rule (per instagram-launch-assets.md): Mini speaks in first person.
 * Never post as the brand talking about itself in the third person, and
 * never invent client stories, numbers, or resort names beyond what the
 * site already publishes.
 */

/** Where a reel's CTA sends the viewer. All paths are verified live routes. */
export type ReelLink = {
  /** Path on ceremonyverse.com, e.g. "/blog/…". No trailing slash. */
  path: string;
  /** Human label used in the caption, e.g. "the Jain catering checklist". */
  label: string;
};

export type ReelPlatformCopy = {
  /** Instagram Reels caption — the longest form, allows a full story. */
  instagram: string;
  /** TikTok caption — shorter, punchier, one idea. */
  tiktok: string;
  /** YouTube Shorts title — query-first, front-loaded keyword. */
  youtubeTitle: string;
  /** YouTube Shorts description — short, links out once. */
  youtubeDescription: string;
  /** Exactly three hashtags, per the ongoing Shorts rule. */
  hashtags: [string, string, string];
};

export type ReelId =
  | "r01"
  | "r02"
  | "r03"
  | "r04"
  | "r05"
  | "r06"
  | "r07"
  | "r08";

export type Reel = {
  id: ReelId;
  /** File slug: public/reels/<slug>.mp4 and <slug>-cover.jpg */
  slug: string;
  /** The on-screen headline, and the reel's search intent. */
  title: string;
  /** One-line topic cluster this reel belongs to. */
  topic: string;
  /** Duration in seconds. */
  duration: number;
  /** The spoken/on-screen hook — the first 3 seconds. */
  hook: string;
  /** Where the CTA goes. */
  link: ReelLink;
  /** Alt text for the cover image (accessibility + image SEO). */
  coverAlt: string;
  /** Primary search phrase this reel answers. */
  keyword: string;
  /**
   * The question this reel answers, and the answer in full.
   *
   * This is the AEO payload. An AI answer engine does not index a video;
   * it indexes a question with a self-contained answer. Putting the
   * question and the complete answer in FAQPage schema on the reel's own
   * page makes the reel quotable — the answer engine has text to lift,
   * and the page it lifts from is the one with the video and the tool.
   */
  faq: { question: string; answer: string };
  copy: ReelPlatformCopy;
};

export const REELS: Reel[] = [
  {
    id: "r01",
    slug: "baraat-horse",
    title: "The horse almost ruined the baraat",
    topic: "baraat-planning",
    duration: 14,
    hook: "The resort had a horse. What it did not have was a horse trained for 150 people and a dhol.",
    link: {
      path: "/planning-tools/baraat-event-planner",
      label: "the free Baraat & Event Logistics Planner",
    },
    coverAlt:
      "Indian wedding baraat in pink and mint sherwanis dancing outside a resort in Cancun, Mexico",
    keyword: "indian wedding baraat planner mexico",
    faq: {
      question: "What should I ask a resort before booking a baraat?",
      answer: "Ask what the resort's animal and vendor vendors have actually handled at an event of your size, and get the answer in writing. The specific question that matters is whether the horse or animal provider has run a procession of roughly a hundred-plus people with a dhol behind it, because an untrained animal can be spooked by noise and movement. Also ask for the procession route in writing, including the distance, the surface, whether it is level, whether it has steps, and where the crowd will stand. A resort that has hosted one-night weddings may not have planned for an open outdoor procession. At my family's 2019 wedding at Hard Rock Cancun, the resort did have a horse, but it had not been trained for a 150-person baraat with a dhol, and we found that out the day before the event. The free Baraat and Event Logistics Planner at ceremonyverse.com generates the exact venue requirements to get in writing before you sign.",
    },

    copy: {
      instagram:
        "The baraat almost didn't happen at our 2019 wedding.\n\nThe resort had a horse. What the resort did not have was a horse trained for the noise and movement of a 150-person baraat behind a dhol. We found out the day before — from the equestrian vendor, casually, like it was a small thing.\n\nThat's when I learned: resorts are built for one-night weddings. Our events ask for a 400-meter unobstructed pathway, a Haldi lawn with shade and a wash-up station, a Sangeet with sound past 10 PM, and power that isn't shared with the kitchen.\n\nI turned every one of those lessons into a free checklist builder. Tick the events you're hosting — Ganesh Puja, Mehndi, Sangeet, Baraat, Vidai, Reception — pick your procession type, and it generates the exact resort venue requirements to get in writing before you sign.\n\nThe horse question alone is worth it.\n\nFree tool in bio — ceremonyverse.com, Planning Tools → Baraat & Event Logistics Planner.",
      tiktok:
        "The resort had a horse. What it did not have was a horse trained for 150 people and a dhol. We found out the day before.\n\nAsk what the resort's animal vendor has actually handled before you book. Free checklist in bio.",
      youtubeTitle: "Baraat at a Mexico resort: the horse almost ruined it",
      youtubeDescription:
        "What the resort's animal vendor has actually handled matters. Ask before you book. Free baraat checklist: ceremonyverse.com/planning-tools/baraat-event-planner",
      hashtags: ["#Baraat", "#IndianWedding", "#DestinationWeddingMexico"],
    },
  },
  {
    id: "r02",
    slug: "vegetarian-is-not-jain",
    title: "\"Vegetarian\" is not the same as Jain",
    topic: "catering",
    duration: 14,
    hook: "At an all-inclusive resort, that difference can unravel your whole menu.",
    link: {
      path: "/blog/jain-satvik-indian-wedding-food-mexico-resorts-checklist",
      label: "the Jain catering checklist",
    },
    coverAlt:
      "Indian bride and groom in red wedding attire seated under a floral mandap",
    keyword: "jain satvik indian wedding food mexico resorts checklist",
    faq: {
      question: "Is vegetarian food the same as Jain food at a resort?",
      answer: "No. Vegetarian food and Jain food are not the same, and at an all-inclusive resort the difference can unravel an entire wedding menu. Vegetarian usually means no meat, fish, egg or garlic. Jain food excludes onion, garlic and root vegetables, and many kitchens also separate Jain preparation and cookware entirely. Ask the resort to confirm six things in writing before you sign: that no onion, garlic or root vegetables are used in Jain dishes; that Jain dishes are cooked in separate cookware; that eggless cake is available for the cake; whether a live Jain chef is on site; that Jain plates are labeled and kept in a separate service corner; and the exact date by which your Jain requirements will be locked in. Deadlines matter more than the list: specialty chef requests go to the resort about 180 days out, strict Jain, Satvik and Halal ingredient requirements typically lock about 90 days out, and the traveling vendor meal count finalizes about 30 days out. Miss the first deadline and the later ones stop being negotiable. The full contract-ready clause list is at ceremonyverse.com in the Jain and Satvik Indian Wedding Food in Mexico guide.",
    },

    copy: {
      instagram:
        "\"Vegetarian\" is not the same as Jain. And at an all-inclusive resort, that difference can unravel your entire wedding menu.\n\nAt our 2019 wedding, the resort kitchen tried hard — but they couldn't make a Jain version of every dish, because we never put the requirement in writing early enough. The Jain guests were fed. Barely, and late. I started a notebook that night of every question I wished I'd asked.\n\nThat notebook became a contract-ready checklist: no onion, garlic, or root vegetables. Separate cookware. Eggless cake. A live chef on site. A labeled corner for Jain plates. Six clauses you can paste straight into your resort contract.\n\nThe deadlines matter more than the checklist, too: specialty chef requests go to the resort 180 days out, strict Jain-Satvik-Halal ingredients lock at 90 days, and the traveling vendor meal count finalizes at 30.\n\nFree in bio — ceremonyverse.com, Blog → Jain & Satvik Indian Wedding Food in Mexico.",
      tiktok:
        "\"Vegetarian\" is not the same as Jain. We never put it in writing early enough, so the Jain guests were fed. Barely, and late.\n\nPut it in writing BEFORE you sign. Six clauses in the link in bio.",
      youtubeTitle: "Jain vs vegetarian at an all-inclusive resort: 6 clauses to put in writing",
      youtubeDescription:
        "No onion, garlic, root vegetables. Separate cookware. Eggless cake. Live chef. Labeled corner. Six contract-ready clauses: ceremonyverse.com/blog/jain-satvik-indian-wedding-food-mexico-resorts-checklist",
      hashtags: ["#JainWedding", "#IndianWeddingFood", "#DestinationWeddingMexico"],
    },
  },
  {
    id: "r03",
    slug: "mandap-staging-mismatch",
    title: "The mandap was built to spec. It did not fit.",
    topic: "resort-proposal",
    duration: 13,
    hook: "Our decorator built it exactly as designed. The resort required their own staging for the platform.",
    link: {
      path: "/blog/indian-destination-wedding-resort-proposal-traps",
      label: "the resort proposal traps guide",
    },
    coverAlt:
      "Indian bride in a red lehenga standing in a decorated marble mandap at a destination wedding",
    keyword: "indian destination wedding resort proposal traps",
    faq: {
      question: "Why doesn't my mandap fit even though the design was approved?",
      answer: "Because the mandap design was approved before anyone confirmed which staging the resort provides, and the resort's own platform usually has size, height and weight constraints. Before you approve any mandap design, ask the resort four written questions: do you provide the platform or does the decorator; what are the maximum width, depth and height; what does your staging look like in photos, and can we send photos; and can we build on your staging or does the structure have to be freestanding. Then send the resort's answer to your decorator in writing so the design is built against the real constraints. This is a proposal trap rather than a decorator failure: at my family's 2019 wedding, both the decorator and the resort were doing their jobs correctly and the plan was still wrong, because the resort required its own staging for the platform and its staging had a size constraint nobody had asked about. The full guide is at ceremonyverse.com in the Indian Destination Wedding Resort Proposal Traps article.",
    },

    copy: {
      instagram:
        "The mandap was built to spec. It did not fit.\n\nAt our 2019 wedding, our decorator built the mandap exactly as it was designed in the approved renderings. The problem wasn't our decorator. The problem was that the resort required their own staging for the platform, and their staging had a size constraint we were never told about.\n\nTwo people from two different companies were both doing their job correctly. The plan was still wrong.\n\nThis is the trap most families walk into: you approve a mandap design before anyone confirms which staging the resort provides, how big it can be, what it can carry, and whether the resort's own setup even permits your structure.\n\nSo before you approve any mandap design, ask the resort four questions:\n\n→ Do you provide the platform, or does the decorator?\n→ What are the maximum width, depth and weight?\n→ What does your staging look like? Send photos.\n→ Can we build on it, or does it have to be freestanding?\n\nThen send that answer to your decorator in writing.\n\nFree guide in bio — ceremonyverse.com, Blog → Indian Destination Wedding Resort Proposal Traps.",
      tiktok:
        "The mandap was built to spec. It did not fit. The resort required their own staging — and had a size constraint nobody told us about.\n\nAsk which staging the resort requires BEFORE you approve the design.",
      youtubeTitle: "Mandap sizing trap: ask which staging the resort requires first",
      youtubeDescription:
        "Your decorator can be right and the plan can still be wrong. Ask about platform width, depth, weight and photos before approving the design. Guide: ceremonyverse.com/blog/indian-destination-wedding-resort-proposal-traps",
      hashtags: ["#IndianWeddingMandap", "#DestinationWedding", "#WeddingPlanningTips"],
    },
  },
  {
    id: "r04",
    slug: "room-block-buildings",
    title: "We asked for the rate. We never asked for the building.",
    topic: "room-block",
    duration: 14,
    hook: "The rate was good. The block was split across two buildings.",
    link: {
      path: "/planning-tools/guest-list",
      label: "the Room-Block Matrix Calculator",
    },
    coverAlt:
      "Two women in pastel sarees walking together at a destination wedding in Riviera Maya, Mexico",
    keyword: "indian destination wedding room block building placement",
    faq: {
      question: "What should I check about a resort room block before I sign?",
      answer: "Check which building each block of rooms sits in, which floor, whether there is elevator access, and which side of the family gets which rooms. A good rate does not tell you any of that. The specific things to get in writing are: the building and floor for each room category, whether the block is split across more than one building, elevator and accessibility coverage for the block, the walk from the lobby to the furthest room, and how rooms are distributed across the two sides of the family. At my family's 2023 wedding at Generations Riviera Maya, roughly 130 guests, the resort gave us a strong rate and then split the block across two buildings, so elderly relatives got a ten-minute walk and families with small children got no elevator. Room count also needs a buffer above the guest count because traditional family distribution does not follow one-room-per-guest. The free Room-Block Matrix Calculator in the Guest List Manager at ceremonyverse.com builds the full room matrix from your guest count.",
    },

    copy: {
      instagram:
        "Nobody warns you that the room block is where Indian destination weddings hurt the most.\n\nAt my family's 2023 wedding in the Riviera Maya, the resort gave us a great room-block rate — and then split the block across two buildings. Our elderly aunts and uncles got rooms a ten-minute walk from the main lobby. No elevator access for the young families. We had asked for the rate. We never asked for the building.\n\nSo I built a free tool that asks the questions your resort salesperson won't:\n\n→ How many rooms do 120 guests actually need? (It's not 60 — traditional family distribution needs a buffer.)\n→ How many of those must be accessible, lobby-level rooms for grandparents?\n→ How many King rooms versus Double-Queen rooms when half your guests arrive as family units with kids?\n\nMove two sliders, enter your guest count, and the full matrix builds itself.\n\nIt's free, it takes two minutes, and it's in our bio — ceremonyverse.com, Planning Tools → Guest List & Room-Block Matrix.",
      tiktok:
        "We asked for the rate. We never asked for the building. Grandparents got a 10-minute walk. Families with kids got no elevator.\n\nAsk which building, which floor, and which side of the family. Free tool in bio.",
      youtubeTitle: "Room block trap: you asked for the rate, not the building",
      youtubeDescription:
        "Which building, which floor, which side of the family. Free Room-Block Matrix Calculator: ceremonyverse.com/planning-tools/guest-list",
      hashtags: ["#RoomBlock", "#SouthAsianWedding", "#DestinationWeddingMexico"],
    },
  },
  {
    id: "r05",
    slug: "vendor-meal-at-the-end",
    title: "The vendor meal charge arrived on the final invoice",
    topic: "hidden-costs",
    duration: 13,
    hook: "Nobody mentioned vendor meals in the proposal.",
    link: {
      path: "/blog/cancun-indian-wedding-hidden-fees-av-decor-vendor-passes",
      label: "the hidden-fees guide",
    },
    coverAlt:
      "Indian wedding party in blue and gold sherwanis standing together at a destination wedding",
    keyword: "hidden resort fees indian wedding cancun vendor meals",
    faq: {
      question: "What hidden costs should I check in a destination wedding resort contract?",
      answer: "The costs that most often appear after you have signed are vendor meals, vendor rooms, vendor passes or wristbands, AV and decor charges, and taxes or service fees that were quoted net. For vendor meals specifically, the common policy at an all-inclusive resort is that any vendor on site longer than a set number of hours, often four, receives a resort meal billed at the vendor rate rather than the group rate. At my family's 2024 wedding at Royalton Mexico, roughly 80 guests, we had a decorator, a DJ, a mehndi artist and a photographer on site, and the vendor meal charge appeared on the final invoice with no mention in the proposal. Ask in writing before you sign: whether a vendor meal is included and at what rate; how long a vendor must be on site to trigger it; whether vendor rooms are required and for how many nights; whether there is a vendor pass or wristband fee per person per day; and whether AV and decor are subject to the same rules as catering. The full guide with the exact questions to ask is at ceremonyverse.com in the Hidden Fees in a Cancun Indian Wedding article.",
    },

    copy: {
      instagram:
        "The vendor meal charge arrived on the final invoice.\n\nAt our 2024 wedding in Royalton, Mexico, nobody mentioned vendor meals in the proposal. We had a decorator, a DJ, a mehndi artist and a photographer — four vendors on site. All four stayed over four hours. Under the resort's policy, that means a resort meal for each of them — billed at the vendor rate, not the group rate.\n\nIt wasn't a large number. It was just the kind of line item you find on the last invoice, after the contract is signed and the number is already sunk.\n\nAt an all-inclusive resort, the vendor rules are usually buried. Ask before you sign:\n\n→ Is a vendor meal included, and at what rate?\n→ What counts as \"on site over four hours\"?\n→ Do we pay vendor rooms, and how many nights?\n→ Is there a vendor pass or wristband fee per person, per day?\n→ Are AV and decor subject to the same rules as catering?\n\nThe free guide lists five costs that show up exactly like this — AV, decor, vendor passes and more — with the question to ask that gets each one in writing. Read it before the proposal, not after the invoice.\n\nFree in bio — ceremonyverse.com, Blog → Hidden Fees in a Cancun Indian Wedding.",
      tiktok:
        "Nobody mentioned vendor meals in the proposal. Any vendor on site over four hours gets a resort meal — at the vendor rate.\n\nOur decorator, DJ, mehndi artist and photographer. Ask BEFORE you sign, not at the invoice.",
      youtubeTitle: "Hidden resort fees: the vendor meal charge on the final invoice",
      youtubeDescription:
        "Vendor meals, vendor rooms, vendor passes, AV and decor. Five costs that appear after the contract is signed. Free guide: ceremonyverse.com/blog/cancun-indian-wedding-hidden-fees-av-decor-vendor-passes",
      hashtags: ["#HiddenFees", "#DestinationWedding", "#IndianWeddingPlanner"],
    },
  },
  {
    id: "r06",
    slug: "lehenga-live-video",
    title: "Your parents will ask one question",
    topic: "outfit-sourcing",
    duration: 13,
    hook: "\"Is the embroidery really that heavy in person?\"",
    link: {
      path: "/blog/how-to-buy-bridal-lehenga-from-india-usa",
      label: "the bridal lehenga sourcing guide",
    },
    coverAlt:
      "Indian bride and groom in red and gold wedding attire smiling at their destination wedding",
    keyword: "how to buy bridal lehenga from india usa",
    faq: {
      question: "How do I check a bridal lehenga from India before I pay?",
      answer: "Do a live video call with the boutique before you pay, in daylight, and check three things: the blouse stitching, by holding it up and showing the inside seam; the skirt flare, by having them spin it so you can see how far it opens; and the border weight, by asking them to weigh it or compare it against something you know. Photos, studio lighting and filters all misrepresent embroidery density, and a zardozi lehenga that looks heavy in a listing can be much lighter in your hands. Ask for the measurements of the finished garment rather than the body, because that gap is where lehenga orders most often go wrong. Do not accept a WhatsApp video or a photo the boutique took for you, and do not pay before the call. The full step-by-step guide is at ceremonyverse.com in the How to Buy a Bridal Lehenga from India to the USA article.",
    },

    copy: {
      instagram:
        "Your parents will ask one question about any bridal lehenga you order from India.\n\n\"Is the embroidery really that heavy in person?\"\n\nPhotos lie. Light lies. Filters lie. A zardozi lehenga that looks like it weighs eight kilos in a photo can weigh four in your hands — and no one can tell that from a listing page.\n\nSo before you pay, do a live video call with the boutique. Not on WhatsApp. Not with a photo they took for you. On a live call, in daylight, and ask for these three things:\n\n→ Blouse stitching — hold it up and show the inside seam.\n→ Skirt flare — have them spin it, so you can see how far it opens.\n→ Border weight — ask them to weigh it, or compare it against something you know.\n\nThen get the measurements of the finished garment, not the body. The difference is where lehengas actually go wrong.\n\nBefore you pay. Not after it ships.\n\nFree guide in bio — ceremonyverse.com, Blog → How to Buy a Bridal Lehenga from India.",
      tiktok:
        "Photos lie. Light lies. Filters lie. Your parents will ask: \"Is the embroidery really that heavy in person?\"\n\nDo a live video call. Daylight. Blouse stitching, skirt flare, border weight. Before you pay.",
      youtubeTitle: "Buying a bridal lehenga from India: the live video call checklist",
      youtubeDescription:
        "Blouse stitching, skirt flare, border weight. Check the zardozi density on a live daylight video call before you pay. Guide: ceremonyverse.com/blog/how-to-buy-bridal-lehenga-from-india-usa",
      hashtags: ["#BridalLehenga", "#IndianBridalWear", "#WeddingOutfitTips"],
    },
  },
  {
    id: "r07",
    slug: "outfit-coordination-became-a-business",
    title: "I coordinated my son's outfits. Then a couple asked.",
    topic: "outfit-coordination",
    duration: 13,
    hook: "That request is why CeremonyVerse exists.",
    link: {
      path: "/how-it-works",
      label: "how the outfit coordination works",
    },
    coverAlt:
      "Indian groom and groomsmen in navy blue and gold sherwanis with dhol drums at a wedding",
    keyword: "indian wedding outfit coordination nri brides",
    faq: {
      question: "How does remote Indian wedding outfit coordination work?",
      answer: "It works as a written scope with a deadline and a remedy, not as a series of hopeful messages. The process I built for my own son's wedding, and then formalized when a couple asked, has four parts: measurements taken remotely against a published measurement guide, with the family guided step by step; fabric swatches sent and returned so the choice is confirmed rather than assumed; written approvals at each stage, so nobody is guessing what was agreed; and a deadline that cannot slip, because the wedding date cannot move. The part that turned documentation into a service was the remedy: if the tailoring does not meet the agreed specification by the deadline, there is a defined next step. That is the difference between a service and an assurance. The written scope, the measurement process and the remedy terms are set out at ceremonyverse.com on the How It Works page.",
    },

    copy: {
      instagram:
        "I coordinated my son's outfits. Then a couple asked.\n\nThe outfit cost one price. The process was the hard part.\n\nMeasuring remotely across time zones. Fabric swatches sent and returned. Written approvals so nobody was guessing. A deadline that could not slip, because the wedding date could not move.\n\nI documented every step of it — because I'd done it once for my own family, and I knew exactly what had to be true for it to work twice.\n\nWhat turned that documentation into a service is the part nobody expects: a written scope with a remedy. If the tailoring does not meet the spec by the deadline, there is a defined next step. That is the whole difference between \"we'll do our best\" and something you can hand a deadline.\n\nSo now it runs for couples whose families are in three different time zones, sourcing from India, with the same written approvals and the same deadline.\n\nIf that's your situation, this is what it looks like — ceremonyverse.com, How It Works.",
      tiktok:
        "I coordinated my son's outfits. Then a couple asked. The outfit cost one price. The process was the hard part.\n\nMeasuring remotely, swatches, written approvals, a deadline that could not slip. Now it's a written scope with a remedy.",
      youtubeTitle: "Remote Indian wedding outfit coordination: how it works",
      youtubeDescription:
        "Measuring remotely across time zones, fabric swatches, written approvals and a deadline that cannot slip. A written scope with a remedy: ceremonyverse.com/how-it-works",
      hashtags: ["#IndianWeddingOutfits", "#WeddingCoordination", "#NRIWedding"],
    },
  },
  {
    id: "r08",
    slug: "parents-see-the-ceremony",
    title: "Your parents will not care how pretty the mandap is",
    topic: "site-visit",
    duration: 13,
    hook: "If they cannot see the ceremony — or if they are sitting in full sun.",
    link: {
      path: "/nri-gujarati-parents-guide-destination-wedding",
      label: "the guide for Indian parents at a destination wedding",
    },
    coverAlt:
      "Indian bride performing a ritual with guests watching at a destination wedding ceremony",
    keyword: "nri gujarati parents guide destination wedding",
    faq: {
      question: "What should I check for elderly parents at a destination wedding?",
      answer: "Three things, all checked on a site visit rather than assumed: shade for elders, a side seating position with a clear view of the havan, and the distance from the ceremony space to the rooms. On shade, ask where the sun sits during the actual ceremony window, typically a late-afternoon start, and whether there is seating under cover, because an elder seated in full sun for two hours will not experience the ceremony as intended. On seating, check that an elder at the side table can actually see the fire and the rituals and can hear the pheras. On distance, measure the walk for someone who is not taking the shuttle, because for an elder in a sari and flat shoes, across the property is a real distance. All three should be confirmed before the resort contract is signed, not during the walk-through with the salesperson present. The longer guide for families planning from abroad is at ceremonyverse.com in the NRI Gujarati Parents Guide to Destination Weddings.",
    },

    copy: {
      instagram:
        "Your parents will not care how pretty the mandap is.\n\nIf they cannot see the ceremony — or if they are sitting in full sun for two hours — the mandap did not work for them.\n\nThis is the part of a destination wedding that gets planned from a distance, by people who are 30 and mobile, for parents who are 65 and not. Three things I now check on every site visit:\n\n→ Shade for elders. Where does the sun sit at the ceremony hour, and is there seating under cover? Not \"some shade\" — shade at 2 PM, in the actual ceremony window.\n\n→ Side seating with a clear view of the havan. Can an elder at the side table actually see the fire and the rituals? Sound matters too — can they hear the pheras?\n\n→ How far is the ceremony space from the rooms? For an elder who is not taking the shuttle, \"across the property\" is a real distance in flip-flops and a sari.\n\nAll three, before you sign the resort contract. Not on the walk-through with the salesperson present.\n\nFree guide in bio — ceremonyverse.com, NRI Gujarati Parents → Destination Wedding Guide.",
      tiktok:
        "Your parents will not care how pretty the mandap is. If they cannot see the ceremony — or they're sitting in full sun — it did not work for them.\n\nCheck shade for elders, side seating with a view of the havan, and distance from the rooms. Before you sign.",
      youtubeTitle: "Planning a destination wedding for Indian parents: 3 checks before you sign",
      youtubeDescription:
        "Shade for elders, side seating with a clear view of the havan, and distance from the rooms. All before you sign the resort contract. Guide: ceremonyverse.com/nri-gujarati-parents-guide-destination-wedding",
      hashtags: ["#IndianWeddingPlanning", "#DestinationWeddingMexico", "#NRIParents"],
    },
  },
];

/** Stable lookup by reel id. */
export function getReel(id: ReelId): Reel | undefined {
  return REELS.find((r) => r.id === id);
}

/** Stable lookup by file slug. */
export function getReelBySlug(slug: string): Reel | undefined {
  return REELS.find((r) => r.slug === slug);
}

/**
 * The launch order.
 *
 * Ordered by topic breadth and by the strength of the source story, not by
 * recency. The two broadest pain points (room block, then catering) open
 * the run because they reach the largest audience; the founder story (r07)
 * lands mid-run, once the audience already trusts the expertise; the two
 * most specific ones (r06 lehenga, r03 mandap) close it.
 *
 * r02 and r08 also need a visual separation from r03 — they share a
 * source photograph with a neighbour in the order below, so never post
 * two of them back to back.
 */
export const REEL_LAUNCH_ORDER: ReelId[] = [
  "r04", // room block — broadest pain point, proven post #1 on the site
  "r02", // catering / Jain — answer-first checklist, strong search intent
  "r01", // baraat — emotionally specific, own-family story
  "r05", // hidden costs — matches the top-performing Short (1,085 views)
  "r08", // parents / site visit — widens the audience to parents
  "r07", // founder story — why CeremonyVerse exists
  "r06", // lehenga live video — matches the top Short (1,193 views)
  "r03", // mandap staging — most specific, closes the run
];

/** Full public URL of a reel's video file. */
export function reelVideoUrl(slug: string): string {
  return `/reels/${slug}.mp4`;
}

/** Full public URL of a reel's cover image. */
export function reelCoverUrl(slug: string): string {
  return `/reels/${slug}-cover.jpg`;
}
