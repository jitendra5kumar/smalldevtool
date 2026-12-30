import { notFound } from "next/navigation";
import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { ChevronDown } from "lucide-react";
import Link from "next/link";
import FavoriteButton from "@/components/FavoriteButton";
import JsonLd from "@/components/JsonLd";
import ToolFormSkeleton from "@/components/ToolFormSkeleton";
import ToolGlyph from "@/components/ToolGlyph";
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

const ToolForm = dynamic(() => import("@/components/ToolForm"), { loading: () => <ToolFormSkeleton /> });

const headingClass = "text-2xl font-semibold text-ink";
const textClass = "leading-7 text-slate-700";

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
  const relatedPosts = (await getBlogPosts()).filter((post) => isGuideForTool(post, tool.slug)).slice(0, 3);

  return (
    <ToolLayout
      title={pageTitle}
      description={pageDescription}
      action={<FavoriteButton slug={tool.slug} name={tool.name} />}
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

      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div className="min-w-0 space-y-12">
          {content.howTo && (
            <section>
              <h2 className={headingClass}>{content.howTo.title}</h2>
              <ol className="mt-5 space-y-5">
                {content.howTo.steps.map((step, index) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-bold text-primary" aria-hidden="true">
                      {index + 1}
                    </span>
                    <div>
                      <h3 className="pt-1 font-semibold text-ink">{step.title}</h3>
                      <p className={`mt-1 ${textClass}`}>{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {example && (
            <section>
              <h2 className={headingClass}>Example</h2>
              <div className="mt-4 grid gap-4 md:grid-cols-2">
                {[
                  { label: "Input", text: example.input },
                  { label: "Output", text: example.output }
                ].map((item) => (
                  <div key={item.label} className="min-w-0">
                    <h3 className="text-sm font-semibold text-ink">{item.label}</h3>
                    <pre className="mt-2 whitespace-pre-wrap break-words rounded-lg bg-slate-50 p-4 text-sm leading-6 text-ink">{item.text}</pre>
                  </div>
                ))}
              </div>
              {example.note && <p className={`mt-3 ${textClass}`}>{example.note}</p>}
            </section>
          )}

          {[content.features, content.useCases].map(
            (part) =>
              part && (
                <section key={part.title}>
                  <h2 className={headingClass}>{part.title}</h2>
                  <dl className="mt-4 space-y-4">
                    {part.items.map((item) => (
                      <div key={item.title}>
                        <dt className="font-semibold text-ink">{item.title}</dt>
                        <dd className={textClass}>{item.description}</dd>
                      </div>
                    ))}
                  </dl>
                </section>
              )
          )}

          {!!limits?.length && (
            <section>
              <h2 className={headingClass}>Limits to know about</h2>
              <ul className={`mt-4 list-disc space-y-2 pl-5 marker:text-brand ${textClass}`}>
                {limits.map((limit) => (
                  <li key={limit}>{limit}</li>
                ))}
              </ul>
            </section>
          )}

          {!!troubleshooting?.length && (
            <section>
              <h2 className={headingClass}>Common problems and fixes</h2>
              <dl className="mt-4 space-y-4">
                {troubleshooting.map((item) => (
                  <div key={item.problem}>
                    <dt className="font-semibold text-ink">{item.problem}</dt>
                    <dd className={textClass}>{item.fix}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {!!faqs?.length && (
            <section>
              <h2 className={headingClass}>Frequently asked questions</h2>
              <div className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
                {faqs.map((faq) => (
                  <details key={faq.question} className="group">
                    <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 py-3 font-semibold text-ink [&::-webkit-details-marker]:hidden">
                      <h3>{faq.question}</h3>
                      <ChevronDown className="h-5 w-5 shrink-0 text-primary transition-transform group-open:rotate-180" aria-hidden="true" />
                    </summary>
                    <p className={`pb-4 ${textClass}`}>{faq.answer}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {[content.comparison, content.closing].map(
            (part) =>
              part && (
                <section key={part.title}>
                  <h2 className={headingClass}>{part.title}</h2>
                  <div className={`mt-4 space-y-3 ${textClass}`}>
                    {part.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              )
          )}
        </div>

        <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
          {!!relatedTools.length && (
            <section>
              <h2 className="text-lg font-semibold text-ink">Related tools</h2>
              <ul className="mt-3 divide-y divide-slate-200 border-y border-slate-200">
                {relatedTools.map((item) => (
                  <li key={item.slug}>
                    <Link href={`/tools/${item.slug}`} className="flex min-h-12 items-center gap-3 py-2 font-medium text-ink hover:text-primary">
                      <ToolGlyph slug={item.slug} className="h-5 w-5 shrink-0 text-primary" />
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={`/category/${primaryCategory}`} className="mt-3 inline-block py-2 font-semibold text-primary hover:underline">
                All {categoryTitle}
              </Link>
            </section>
          )}

          {!!relatedPosts.length && (
            <section>
              <h2 className="text-lg font-semibold text-ink">Guides</h2>
              <ul className="mt-3 space-y-3">
                {relatedPosts.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/blog/${post.slug}`} className="block py-1 leading-6 text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-primary">
                      {post.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>
    </ToolLayout>
  );
}
