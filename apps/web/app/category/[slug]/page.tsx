import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getCategories, getCategoryBySlug, getToolsByCategory } from "@/lib/tools";
import { absoluteUrl, breadcrumbSchema, buildPageMetadata, fitDescription, pickTitle, SITE_NAME } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import ToolGrid from "@/components/ToolGrid";
import ToolLayout from "@/components/ToolLayout";

type Props = {
  params: { slug: string };
};

export function generateStaticParams() {
  return getCategories().map((category) => ({ slug: category.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const category = getCategoryBySlug(params.slug);

  if (!category) {
    return {
      title: "Category Not Found",
      description: "The requested tool category could not be found.",
      robots: { index: false, follow: false }
    };
  }

  const count = getToolsByCategory(params.slug).length;
  const lower = category.title.toLowerCase();

  return buildPageMetadata({
    title: pickTitle([
      `Free ${category.title} Online - ${count} Tools, No Signup | ${SITE_NAME}`,
      `Free ${category.title} Online - ${count} Tools | ${SITE_NAME}`,
      `Free ${category.title} Online | ${SITE_NAME}`
    ]),
    description: fitDescription([
      `Browse ${count} free ${lower} online. ${category.description}`,
      "No sign-up needed, fast results and secure handling on any device.",
      `Every ${lower.replace(/ tools$/, "")} tool opens right in your browser.`,
      "Open a tool, add your input and get a result in seconds.",
      "Free to use with no watermark, registration or software to install.",
      "No sign-up needed.",
      "Free and fast."
    ]),
    path: `/category/${params.slug}`,
    imageAlt: `${category.title} - free online tools`
  });
}

export const revalidate = 1800;

export default function CategoryPage({ params }: Props) {
  const category = getCategoryBySlug(params.slug);
  if (!category) notFound();
  const toolList = getToolsByCategory(params.slug);
  if (!toolList.length) notFound();
  const otherCategories = getCategories().filter((item) => item.slug !== category.slug);
  const lower = category.title.toLowerCase();

  return (
    <ToolLayout
      title={category.title}
      description={category.description}
      badge="Category"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Categories", href: "/categories" },
        { label: category.title }
      ]}
    >
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${absoluteUrl(`/category/${category.slug}`)}#collection`,
          name: `${category.title} - ${SITE_NAME}`,
          description: category.description,
          url: absoluteUrl(`/category/${category.slug}`),
          inLanguage: "en",
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: toolList.length,
            itemListElement: toolList.map((tool, index) => ({
              "@type": "ListItem",
              position: index + 1,
              url: absoluteUrl(`/tools/${tool.slug}`),
              name: tool.name
            }))
          }
        }}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Categories", path: "/categories" },
          { name: category.title, path: `/category/${category.slug}` }
        ])}
      />

      <section aria-labelledby="category-tools-heading">
        <h2 id="category-tools-heading" className="mb-4 text-2xl font-semibold text-slate-900">
          All {lower} ({toolList.length})
        </h2>
        <ToolGrid tools={toolList} />
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-soft">
        <h2 className="text-xl font-semibold text-slate-900">About our {lower}</h2>
        <p className="mt-3 text-sm leading-6 text-slate-600">
          {category.description} Every tool in this category is free, works in your browser and does not require an
          account. Pick the tool that matches your task, add your input and get the result in a few seconds. You can
          also read our{" "}
          <Link href="/blog" className="font-semibold text-primary hover:text-teal-700">
            guides and tutorials
          </Link>{" "}
          to learn best practices, or use the{" "}
          <Link href="/categories/find" className="font-semibold text-primary hover:text-teal-700">
            tool finder
          </Link>{" "}
          to search by keyword.
        </p>
      </section>

      <nav aria-label="Other categories">
        <h2 className="mb-3 text-xl font-semibold text-slate-900">Explore other categories</h2>
        <ul className="flex flex-wrap gap-2">
          {otherCategories.map((item) => (
            <li key={item.slug}>
              <Link
                href={`/category/${item.slug}`}
                className="inline-flex rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-primary hover:text-primary"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </ToolLayout>
  );
}
