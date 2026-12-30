import { Metadata } from "next";
import BlogCard from "@/components/BlogCard";
import JsonLd from "@/components/JsonLd";
import ToolLayout from "@/components/ToolLayout";
import { getBlogPosts, toBlogSummary } from "@/lib/blog";
import { SITE_NAME, SITE_URL, SITE_LOGO_PATH, absoluteUrl, breadcrumbSchema, buildPageMetadata } from "@/lib/seo";

export const revalidate = 3600;

export const metadata: Metadata = buildPageMetadata({
  title: "SmallDevTool Blog - Guides on PDF, Image & Online Tools",
  description:
    "Read practical guides and tutorials on PDF tools, image optimization, text, SEO and productivity. Learn how to get more from free online tools.",
  path: "/blog",
  imageAlt: "SmallDevTool Blog"
});

export default async function BlogPage() {
  const posts = (await getBlogPosts()).map(toBlogSummary);

  return (
    <ToolLayout
      title="Guides"
      description="Step-by-step help for PDF, image, text and developer tasks, with links to the tools you need."
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
    >
      <ul className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post, index) => (
          <li key={post.slug}>
            <BlogCard post={post} priority={index < 3} />
          </li>
        ))}
      </ul>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": `${absoluteUrl("/blog")}#blog`,
          name: "SmallDevTool Blog",
          description: "Guides for PDF, image, text and developer tasks",
          url: absoluteUrl("/blog"),
          inLanguage: "en",
          publisher: {
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
            logo: { "@type": "ImageObject", url: absoluteUrl(SITE_LOGO_PATH) }
          },
          blogPost: posts.map((post) => ({
            "@type": "BlogPosting",
            headline: post.title.slice(0, 110),
            description: post.description,
            url: absoluteUrl(`/blog/${post.slug}`),
            image: post.image,
            datePublished: post.date,
            author: { "@type": "Organization", name: post.author || SITE_NAME }
          }))
        }}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" }
        ])}
      />
    </ToolLayout>
  );
}
