import { HomePage } from '../components/pages/home-page';
import { buildMetadata, JsonLd } from '@/lib/seo';

// Design: Editorial Proof, Not Pageantry. Homepage metadata supports the same
// refined, trustworthy conversion path expressed by the page-level experience.

export const metadata = buildMetadata({
  path: '/',
  title: 'Gujarati & Hindu Destination Wedding Planner — Mexico, Jamaica & Punta Cana',
  description:
    "Plan a multi-day Gujarati or Hindu destination wedding in Mexico, Jamaica, or Punta Cana with a clear family-facing planning path, practical decision support, and local execution defined in writing.",
  image: '/images/proof/family-destination-baarat.webp',
});

export type PageType = 'home' | 'services' | 'pricing' | 'how-it-works' | 'blog' | 'faq' | 'contact' | 'bridesmaids' | 'groom' | 'groomsmen' | 'family' | 'ceremonial' | 'jewelry' | 'pets' | 'gifts' | 'welcomebags' | 'journey';

const homeFaqSchema = { '@context': 'https://' + 'schema.org', '@type': 'FAQPage', mainEntity: [{ '@type': 'Question', name: 'Do you specialize in Gujarati and Hindu destination weddings?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. CeremonyVerse specializes in multi-day Gujarati and Hindu destination weddings in Mexico, Jamaica, and Punta Cana—including mandap setups, baraat logistics, and written satvik and Jain catering confirmations.' } }, { '@type': 'Question', name: 'What happens during the free 30-minute consultation?', acceptedAnswer: { '@type': 'Answer', text: 'Your free 30-min consult is a focused strategy call with founder Bhamini “Mini” Patel to review your guest count, resort options, cultural rituals, and realistic budget range.' } }, { '@type': 'Question', name: 'What is included in the $300 Feasibility Plan?', acceptedAnswer: { '@type': 'Answer', text: 'The $300 Feasibility Plan stress-tests your guest count, room block commitments, resort contract minimums, and multi-day Indian catering costs against real venue quotes before you sign a resort contract.' } }, { '@type': 'Question', name: 'Do you offer standalone India sourcing packages?', acceptedAnswer: { '@type': 'Answer', text: 'Yes. You can book standalone India sourcing—$799 Guided India Sourcing or $2,499 Full-Service India Sourcing—for bridalwear, groomwear, favors, and ceremony items.' } }] }; export default function Page() {
  return (<><JsonLd id="schema-home-faq" data={homeFaqSchema} /><HomePage /></>);
}
