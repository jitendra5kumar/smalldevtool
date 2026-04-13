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

  return {
    title: `${tool.name} - Free Online Tool | SmallDevTool`,
    description: `${tool.description} Free online ${tool.name} tool. No sign-up required, instant results, secure processing.`,
    keywords: [
      tool.name.toLowerCase(),
      "free tool",
      "online tool",
      primaryCategoryDetails?.title?.toLowerCase() || "tool",
      "converter",
      "editor"
    ],
    alternates: { canonical: `/tools/${tool.slug}` },
    openGraph: {
      title: `${tool.name} | SmallDevTool`,
      description: tool.description,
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
      title: tool.name,
      description: tool.description,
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

  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: tool.name,
    description: tool.description,
    applicationCategory: "UtilitiesApplication",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" }
  };

  return (
    <ToolLayout
      title={tool.name}
      description={tool.description}
      badge={categoryDetails?.title || tool.category}
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: categoryDetails?.title || "Tools", href: `/category/${primaryCategory}` },
        { label: tool.name }
      ]}
    >
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <ToolForm tool={tool} />

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
        <h2 className="text-xl font-semibold text-slate-900">Frequently Asked Questions</h2>
        <div className="mt-4 space-y-4">
          <article className="rounded-lg border border-slate-200 p-4">
            <h3 className="font-semibold text-slate-800">How does this {tool.name.toLowerCase()} work?</h3>
            <p className="mt-2 text-sm text-slate-600">Fill in the required inputs and click Run Tool. The tool processes your request instantly and returns a usable output.</p>
          </article>
          <article className="rounded-lg border border-slate-200 p-4">
            <h3 className="font-semibold text-slate-800">Is this tool free to use?</h3>
            <p className="mt-2 text-sm text-slate-600">Yes, this utility is available at no cost and optimized for fast repeated usage.</p>
          </article>
          <article className="rounded-lg border border-slate-200 p-4">
            <h3 className="font-semibold text-slate-800">Can I reuse the result in my workflow?</h3>
            <p className="mt-2 text-sm text-slate-600">Yes. Use the preview, download, share, and start-over actions in the result section.</p>
          </article>
        </div>
      </section>

      {!!relatedTools.length && (
        <section>
          <h2 className="mb-4 text-2xl font-semibold text-slate-900">Related Tools</h2>
          <ToolGrid tools={relatedTools} />
        </section>
      )}
    </ToolLayout>
  );
}
