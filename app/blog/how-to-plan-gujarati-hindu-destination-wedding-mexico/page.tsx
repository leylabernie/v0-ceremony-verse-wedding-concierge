import { BlogBottomConversionBox } from "@/components/blog-bottom-conversion-box"
import { GujaratiMexicoPlanningGuide, gujaratiMexicoGuideFaqs } from "@/components/gujarati-mexico-planning-guide"
import { VisibleFaqs } from "@/components/visible-faqs";
import { SeoNav } from "@/components/seo-nav";
import { buildBlogPosting, buildBreadcrumb, buildFaqSchema, buildMetadata, JsonLd } from "@/lib/seo";

const title = "How to Plan a Gujarati or Hindu Destination Wedding in Mexico";
const description =
  "Plan a Gujarati or Hindu destination wedding in Mexico with clear guest-document, resort, budget, cultural, family, and on-site responsibilities.";
const path = "/blog/how-to-plan-gujarati-hindu-destination-wedding-mexico/";
const lastModified = "2026-08-21T10:16:00-04:00";

export const metadata = buildMetadata({
  path,
  title,
  description,
  keywords: [
    "Gujarati destination wedding Mexico",
    "Hindu destination wedding Mexico",
    "Indian wedding planning Mexico",
    "Mexico Indian wedding planner",
  ],
  publishedTime: "2026-08-10T12:00:00-04:00",
  modifiedTime: lastModified,
  authorName: "Mini",
  ogType: "article",
});

const blogPostingSchema = buildBlogPosting({
  headline: title,
  description,
  url: path,
  datePublished: "2026-08-10T12:00:00-04:00",
  dateModified: lastModified,
  authorName: "Mini",
  keywords: ["Gujarati destination wedding Mexico", "Hindu wedding Mexico", "Indian wedding planning Mexico"],
});

const breadcrumbSchema = buildBreadcrumb([
  { name: "Blog", url: "/blog/" },
  { name: title, url: path },
]);

const faqSchema = buildFaqSchema(gujaratiMexicoGuideFaqs);

export default function BlogPost() {
  return (
    <main className="min-h-screen bg-[#faf8f5]">
      <JsonLd id="schema-blogposting" data={blogPostingSchema} />
      <JsonLd id="schema-breadcrumb" data={breadcrumbSchema} />
      <JsonLd id="schema-faq" data={faqSchema} />
      <SeoNav />

      <article className="mx-auto max-w-3xl px-6 py-16">
        <p className="mb-4 text-xs font-medium uppercase tracking-widest text-[#7a6841]">
          Destination-wedding planning · 9 min read
        </p>
        <h1 className="mb-6 font-serif text-4xl font-semibold leading-tight text-[#1f1f1f] md:text-5xl">{title}</h1>
        <p className="mb-6 text-lg leading-8 text-[#4d403a]">
          A destination wedding becomes manageable when the family&apos;s cultural decisions, the resort&apos;s written
          terms, and each planner&apos;s responsibilities are organized in one working plan.
        </p>
        <p className="mb-12 text-sm text-[#4d403a]">By <a href="/about/mini/" className="text-[#7a6841] underline underline-offset-4">Mini</a> · Updated August 21, 2026</p>

        <GujaratiMexicoPlanningGuide />
        <VisibleFaqs schema={faqSchema} />
      <BlogBottomConversionBox variant="resort" />
      </article>
    </main>
  );
}
