import Link from "next/link";
import { Metadata } from "next";
import ToolCategoryGrid from "@/components/ToolCategoryGrid";
import JsonLd from "@/components/JsonLd";
import ToolLayout from "@/components/ToolLayout";
import { breadcrumbSchema, buildPageMetadata } from "@/lib/seo";
import { tools } from "@/lib/tools";

export const metadata: Metadata = buildPageMetadata({
  title: "All Tool Categories - PDF, Image, AI & More | SmallDevTool",
  description:
    "Browse all free SmallDevTool tools by category: PDF, image, developer, text, calculators, productivity, security, AI, video tools and converters.",
  path: "/categories",
  imageAlt: "SmallDevTool tool categories"
});

export default function CategoriesPage() {
  return (
    <ToolLayout
      title="All tools by category"
      description={`${tools.length} free tools. Open a category for short descriptions, or go straight to a tool.`}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Categories" }]}
      action={
        <Link href="/categories/find" className="btn-secondary">
          Search tools
        </Link>
      }
    >
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Categories", path: "/categories" }
        ])}
      />
      <ToolCategoryGrid />
    </ToolLayout>
  );
}
