import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getCategories, getCategoryBySlug, getToolsByCategory } from "@/lib/tools";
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
      description: "The requested tool category could not be found."
    };
  }

  return {
    title: `${category.title} Tools | SmallDevTool`,
    description: `Browse and use free ${category.title.toLowerCase()} tools online. ${category.description} No sign-up required.`,
    alternates: {
      canonical: `/category/${params.slug}`
    },
    keywords: [
      category.title.toLowerCase(),
      "free tools",
      "online tools",
      "converter",
      "editor",
      "processor"
    ],
    openGraph: {
      title: `${category.title} Tools | SmallDevTool`,
      description: category.description,
      type: "website",
      url: `https://smalldevtool.com/category/${params.slug}`,
      images: [
        {
          url: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=1200&h=630&fit=crop",
          width: 1200,
          height: 630,
          alt: category.title
        }
      ]
    }
  };
}

export const revalidate = 1800;

export default function CategoryPage({ params }: Props) {
  const category = getCategoryBySlug(params.slug);
  if (!category) notFound();
  const toolList = getToolsByCategory(params.slug);
  if (!toolList.length) notFound();

  return (
    <ToolLayout
      title={category.title}
      description={category.description}
      badge="Category"
      breadcrumbs={[
        { label: "Home", href: "/" },
        { label: "Categories", href: "/" },
        { label: category.title }
      ]}
    >
      <ToolGrid tools={toolList} />
    </ToolLayout>
  );
}
