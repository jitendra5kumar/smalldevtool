import { notFound } from "next/navigation";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import ToolGrid from "@/components/ToolGrid";
import ToolLayout from "@/components/ToolLayout";
import { getCategoryBySlug, getPrimaryCategoryForTool, getRelatedTools, getToolBySlug, tools } from "@/lib/tools";

const ToolForm = dynamic(() => import("@/components/ToolForm"), {
  loading: () => (
    <div className="rounded-2xl border border-slate-200/80 bg-white/90 p-5 shadow-sm">
      <div className="mb-4 flex items-center gap-3">
        <span className="loading-orbital" aria-hidden="true">
          <span className="loading-orbital-core" />
        </span>
        <div>
          <p className="text-sm font-semibold text-slate-900">Loading tool interface</p>
          <p className="text-xs text-slate-500">Building input controls and execution panel</p>
        </div>
      </div>
      <div className="space-y-3">
        <div className="loading-skeleton h-11 rounded-xl" />
        <div className="loading-skeleton h-11 rounded-xl" />
        <div className="loading-skeleton h-24 rounded-xl" />
      </div>
    </div>
  )
});

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return tools.map((tool) => ({ slug: tool.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const tool = getToolBySlug(params.slug);
  if (!tool) return {};

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://smalldevtool.com";
  const primaryCategoryKey = getPrimaryCategoryForTool(tool);
  const primaryCategoryDetails = getCategoryBySlug(primaryCategoryKey);
  const metaTitle = tool.seo?.metaTitle || `${tool.name} - Free Online Tool | SmallDevTool`;
  const metaDescription =
    tool.seo?.metaDescription ||
    `${tool.description} Free online ${tool.name} tool. No sign-up required, instant results, secure processing.`;
  const keywords = [
    tool.seo?.primaryKeyword || tool.name,
    ...(tool.seo?.secondaryKeywords || []),
    "free tool",
    "online tool",
    primaryCategoryDetails?.title || "tool",
    "converter",
    "editor"
  ].map((keyword) => keyword.toLowerCase());

  return {
    title: metaTitle,
    description: metaDescription,
    keywords,
    alternates: { canonical: `/tools/${tool.slug}` },
    openGraph: {
      title: metaTitle,
      description: metaDescription,
      type: "website",
      url: `${baseUrl}/tools/${tool.slug}`,
      images: [
        {
          url: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=630&fit=crop",
          width: 1200,
          height: 630,
          alt: tool.name
        }
      ]
    },
    twitter: {
      card: "summary",
      title: metaTitle,
      description: metaDescription,
      images: ["https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=630&fit=crop"]
    }
  };
}

export const revalidate = 3600;

export default function ToolPage({ params }: Props) {
  const tool = getToolBySlug(params.slug);
  if (!tool) notFound();
  const relatedTools = getRelatedTools(tool.slug);
  const primaryCategory = getPrimaryCategoryForTool(tool);
  const categoryDetails = getCategoryBySlug(primaryCategory);
  const pageTitle = tool.seo?.h1 || tool.name;
  const pageDescription = tool.seo?.intro || tool.description;
  const faqs = tool.seo?.faqs || [
    {
      question: `How does this ${tool.name.toLowerCase()} work?`,
      answer: "Fill in the required inputs and click Run Tool. The tool processes your request instantly and returns a usable output."
    },
    {
      question: "Is this tool free to use?",
      answer: "Yes, this utility is available at no cost and optimized for fast repeated usage."
    },
    {
      question: "Can I reuse the result in my workflow?",
      answer: "Yes. Use the preview, download, share, and start-over actions in the result section."
    }
  ];

  const appSchema = {
    "@context": "https://schema.org",
    "@type": tool.seo ? "WebApplication" : "SoftwareApplication",
    name: tool.name,
    description: tool.seo?.metaDescription || tool.description,
    applicationCategory: tool.seo ? "UtilityApplication" : "UtilitiesApplication",
    operatingSystem: tool.seo ? "All" : undefined,
    browserRequirements: tool.seo ? "Requires JavaScript. Works in all modern browsers." : undefined,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    featureList: tool.seo?.schemaFeatures
  };
  const faqSchema = tool.seo?.faqs
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: tool.seo.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer
          }
        }))
      }
    : null;

  return (
    <ToolLayout
      title={pageTitle}
      description={pageDescription}
      badge={categoryDetails?.title || tool.category}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: categoryDetails?.title || "Tools", href: `/category/${primaryCategory}` },
        { label: tool.name }
      ]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      <ToolForm tool={tool} />

      {tool.seo?.howTo && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">{tool.seo.howTo.title}</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {tool.seo.howTo.steps.map((step, index) => (
              <article key={step.title} className="rounded-lg border border-slate-200 p-4">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-semibold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-3 font-semibold text-slate-800">{step.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{step.description}</p>
                {!!step.bullets?.length && (
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600">
                    {step.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {tool.seo?.features && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">{tool.seo.features.title}</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {tool.seo.features.items.map((feature) => (
              <article key={feature.title} className="rounded-lg border border-slate-200 p-4">
                <h3 className="font-semibold text-slate-800">{feature.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{feature.description}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {tool.seo?.useCases && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">{tool.seo.useCases.title}</h2>
          <div className="mt-4 space-y-4">
            {tool.seo.useCases.items.map((useCase) => (
              <article key={useCase.title} className="rounded-lg border border-slate-200 p-4">
                <h3 className="font-semibold text-slate-800">{useCase.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{useCase.description}</p>
                {!!useCase.bullets?.length && (
                  <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-600">
                    {useCase.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {tool.seo?.comparison && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">{tool.seo.comparison.title}</h2>
          <div className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
            {tool.seo.comparison.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
      )}

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
        <h2 className="text-xl font-semibold text-slate-900">Frequently Asked Questions</h2>
        <div className="mt-4 space-y-4">
          {faqs.map((faq) => (
            <article key={faq.question} className="rounded-lg border border-slate-200 p-4">
              <h3 className="font-semibold text-slate-800">{faq.question}</h3>
              <p className="mt-2 text-sm text-slate-600">{faq.answer}</p>
            </article>
          ))}
        </div>
      </section>

      {tool.seo?.closing && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">{tool.seo.closing.title}</h2>
          <div className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
            {tool.seo.closing.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
      )}

      {!!relatedTools.length && (
        <section>
          <h2 className="mb-4 text-2xl font-semibold text-slate-900">Related Tools</h2>
          <ToolGrid tools={relatedTools} />
        </section>
      )}
    </ToolLayout>
  );
}
