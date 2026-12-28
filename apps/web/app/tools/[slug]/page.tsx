import { notFound } from "next/navigation";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import ToolGrid from "@/components/ToolGrid";
import ToolLayout from "@/components/ToolLayout";
import { getBlogPosts } from "@/lib/blog";
import { isGuideForTool } from "@/lib/guideLinks";
import {
  breadcrumbSchema,
  buildPageMetadata,
  faqSchema,
  getToolMetaDescription,
  getToolMetaTitle,
  toolSchema,
  withSeoOverrides
} from "@/lib/seo";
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
  const baseTool = getToolBySlug(params.slug);
  if (!baseTool) return { title: "Tool Not Found", robots: { index: false, follow: false } };
  const tool = withSeoOverrides(baseTool);

  return buildPageMetadata({
    title: getToolMetaTitle(tool),
    description: getToolMetaDescription(tool),
    path: `/tools/${tool.slug}`,
    imageAlt: `${tool.name} - free online tool`
  });
}

export const revalidate = 3600;
// Every tool is known at build time, so unknown slugs get the static 404 page without a server render.
export const dynamicParams = false;

export default async function ToolPage({ params }: Props) {
  const baseTool = getToolBySlug(params.slug);
  if (!baseTool) notFound();
  const tool = withSeoOverrides(baseTool);
  const relatedTools = getRelatedTools(tool.slug, tool.seo?.related);
  const primaryCategory = getPrimaryCategoryForTool(tool);
  const categoryDetails = getCategoryBySlug(primaryCategory);
  const categoryTitle = categoryDetails?.title || "Tools";
  const pageTitle = tool.seo?.h1 || tool.name;
  const pageDescription = tool.seo?.intro || tool.description;
  const content = tool.seo || {};
  const { example, limits, troubleshooting, faqs } = content;
  const relatedPosts = (await getBlogPosts()).filter((post) => isGuideForTool(post.slug, tool.slug)).slice(0, 3);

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
      <JsonLd data={toolSchema(tool, getToolMetaDescription(tool))} />
      {!!faqs?.length && <JsonLd data={faqSchema(faqs)} />}
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: categoryTitle, path: `/category/${primaryCategory}` },
          { name: tool.name, path: `/tools/${tool.slug}` }
        ])}
      />
      <ToolForm tool={baseTool} />

      {content.howTo && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">{content.howTo.title}</h2>
          <ol className="mt-4 grid gap-4 md:grid-cols-3">
            {content.howTo.steps.map((step, index) => (
              <li key={step.title} className="rounded-lg border border-slate-200 p-4">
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
              </li>
            ))}
          </ol>
        </section>
      )}

      {example && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">Example</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {[
              { label: "Input", text: example.input },
              { label: "Output", text: example.output }
            ].map((item) => (
              <div key={item.label} className="min-w-0">
                <h3 className="text-sm font-semibold text-slate-800">{item.label}</h3>
                <pre className="mt-2 whitespace-pre-wrap break-words rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm leading-6 text-slate-700">
                  {item.text}
                </pre>
              </div>
            ))}
          </div>
          {example.note && <p className="mt-4 text-sm leading-6 text-slate-600">{example.note}</p>}
        </section>
      )}

      {content.features && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">{content.features.title}</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {content.features.items.map((feature) => (
              <article key={feature.title} className="rounded-lg border border-slate-200 p-4">
                <h3 className="font-semibold text-slate-800">{feature.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{feature.description}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {content.useCases && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">{content.useCases.title}</h2>
          <div className="mt-4 space-y-4">
            {content.useCases.items.map((useCase) => (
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

      {content.comparison && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">{content.comparison.title}</h2>
          <div className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
            {content.comparison.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
      )}

      {!!limits?.length && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">Limits to know about</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-slate-600">
            {limits.map((limit) => (
              <li key={limit}>{limit}</li>
            ))}
          </ul>
        </section>
      )}

      {!!troubleshooting?.length && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">Common problems and fixes</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {troubleshooting.map((item) => (
              <article key={item.problem} className="rounded-lg border border-slate-200 p-4">
                <h3 className="font-semibold text-slate-800">{item.problem}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.fix}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      {!!faqs?.length && (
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
      )}

      {content.closing && (
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
          <h2 className="text-xl font-semibold text-slate-900">{content.closing.title}</h2>
          <div className="mt-4 space-y-3 text-sm leading-6 text-slate-600">
            {content.closing.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
      )}

      {!!relatedTools.length && (
        <section>
          <h2 className="mb-4 text-2xl font-semibold text-slate-900">Related Tools</h2>
          <ToolGrid tools={relatedTools} />
          <p className="mt-4 text-sm text-slate-600">
            Looking for more?{" "}
            <Link href={`/category/${primaryCategory}`} className="font-semibold text-primary hover:text-teal-700">
              Browse all {categoryTitle}
            </Link>{" "}
            or{" "}
            <Link href="/categories/find" className="font-semibold text-primary hover:text-teal-700">
              find a tool by keyword
            </Link>
            .
          </p>
        </section>
      )}

      {!!relatedPosts.length && (
        <section>
          <h2 className="mb-4 text-2xl font-semibold text-slate-900">Guides you may find useful</h2>
          <ul className="grid gap-3 md:grid-cols-3">
            {relatedPosts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="block h-full rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-primary"
                >
                  <span className="text-xs font-semibold text-slate-500">{post.category}</span>
                  <span className="mt-1 block font-semibold text-slate-900">{post.title}</span>
                  <span className="mt-2 block text-sm text-slate-600 line-clamp-2">{post.excerpt}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </ToolLayout>
  );
}
