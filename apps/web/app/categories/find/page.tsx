import { Metadata } from "next";
import CategoryToolFinder from "@/components/CategoryToolFinder";
import ToolLayout from "@/components/ToolLayout";
import { buildPageMetadata } from "@/lib/seo";
import { getCategories, getToolSummaries } from "@/lib/tools";

export const metadata: Metadata = {
  ...buildPageMetadata({
    title: "Find the Right Online Tool by Category | SmallDevTool",
    description:
      "Pick a category, type a keyword and jump straight to the free online tool you need. Search PDF, image, AI, text, converter and developer tools in seconds.",
    path: "/categories/find",
    imageAlt: "Find tools by category"
  }),
  // Search UI that repeats the homepage tool list: keep it out of the index, but let crawlers follow its links.
  robots: { index: false, follow: true }
};

export default function CategoryFinderPage() {
  return (
    <ToolLayout
      title="Find a tool"
      description="Type what you want to do, or choose a category."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Categories", href: "/categories" }, { label: "Find a tool" }]}
    >
      <CategoryToolFinder tools={getToolSummaries()} categories={getCategories()} />
    </ToolLayout>
  );
}
