import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import BlogPostContent from "@/components/BlogPostContent";
import BlogSidebar from "@/components/BlogSidebar";
import JsonLd from "@/components/JsonLd";
import ToolGrid from "@/components/ToolGrid";
import {
  getBlogPostBySlug,
  getRelatedBlogPosts,
  getBlogPosts,
  toBlogSummary
} from "@/lib/blog";
import { renderBlogHtml } from "@/lib/blogContent";
import { SITE_NAME, SITE_URL, SITE_LOGO_PATH, absoluteUrl, breadcrumbSchema, buildPageMetadata, fitDescription, pickTitle } from "@/lib/seo";
import { getToolSlugsForPost } from "@/lib/guideLinks";
import { getToolBySlug } from "@/lib/tools";

export const revalidate = 3600;

interface PageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = await getBlogPostBySlug(params.slug);

  if (!post) {
    return {
      title: "Post Not Found",
      description: "The blog post you're looking for doesn't exist.",
      robots: { index: false, follow: false }
    };
  }

  const baseTitle = (post.seoTitle || post.title).replace(/\s*\|\s*SmallDevTool\s*$/i, "").trim();
  const title = pickTitle([
    `${baseTitle} - Complete Guide | ${SITE_NAME}`,
    `${baseTitle} - Free Guide | ${SITE_NAME}`,
    `${baseTitle} | ${SITE_NAME}`,
    baseTitle
  ]);
  const description = fitDescription([
    post.seoDescription || post.description,
    post.description,
    `Read the full guide on ${SITE_NAME}.`,
    "Read the full guide."
  ]);

  return {
    ...buildPageMetadata({
      title,
      description,
      path: `/blog/${post.slug}`,
      image: post.image || undefined,
      imageAlt: post.title,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.date,
      authors: [post.author],
      section: post.category,
      tags: post.keywords
    }),
    authors: [{ name: post.author }]
  };
}

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({
    slug: post.slug
  }));
}

export default async function BlogPostPage({ params }: PageProps) {
  const post = await getBlogPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const contentHtml = renderBlogHtml(post.content);
  const relatedPosts = await getRelatedBlogPosts(params.slug, 3);
  const relatedTools = getToolSlugsForPost(post.slug).flatMap((slug) => getToolBySlug(slug) || []);
  const allPosts = await getBlogPosts();
  const currentIndex = allPosts.findIndex((p) => p.slug === params.slug);
  const previousPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;

  return (
    <main className="space-y-12 pb-12 sm:space-y-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href="/blog"
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3 hover:text-indigo-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Blog
        </Link>

     
<div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 lg:grid-cols-[1fr_320px]">

  {/* Main Content */}
  <div>
    <BlogPostContent post={toBlogSummary(post)} contentHtml={contentHtml} />
  </div>

  {/* Sidebar */}
  <aside className="hidden h-fit lg:block">
    <div className="sticky top-24">
      <BlogSidebar relatedPosts={relatedPosts.map(toBlogSummary)} currentPost={toBlogSummary(post)} />
    </div>
  </aside>

</div>
      </div>

      {!!relatedTools.length && (
        <section className="mx-auto w-full max-w-7xl space-y-4 px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-semibold text-slate-900">Tools for this guide</h2>
          <ToolGrid tools={relatedTools} />
        </section>
      )}

      {(previousPost || nextPost) && (
        <nav aria-label="More guides" className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="mb-4 text-2xl font-semibold text-slate-900">More guides</h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {[previousPost, nextPost].map(
              (item) =>
                item && (
                  <li key={item.slug}>
                    <Link
                      href={`/blog/${item.slug}`}
                      className="block h-full rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-primary"
                    >
                      <span className="text-xs font-semibold text-slate-500">{item.category}</span>
                      <span className="mt-1 block font-semibold text-slate-900">{item.title}</span>
                    </Link>
                  </li>
                )
            )}
          </ul>
        </nav>
      )}

      {/* CTA Section */}
      <section className="relative overflow-hidden border-t border-slate-200 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -left-20 bottom-0 h-60 w-60 rounded-full bg-secondary/20 blur-3xl" />
        
        <div className="relative mx-auto max-w-4xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-primary">Next Step</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Ready to use these tools?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            Browse all free tools, or search by task and file type.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110 sm:px-8 sm:py-4"
          >
            Explore All Tools
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* SEO Schema */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "@id": `${absoluteUrl(`/blog/${post.slug}`)}#article`,
          headline: post.title.slice(0, 110),
          description: post.seoDescription || post.description,
          image: post.image ? [post.image] : [absoluteUrl("/opengraph-image")],
          datePublished: post.date,
          dateModified: post.date,
          inLanguage: "en",
          articleSection: post.category,
          keywords: post.keywords?.join(", "),
          author: { "@type": "Organization", name: post.author || SITE_NAME, url: SITE_URL },
          publisher: {
            "@type": "Organization",
            name: SITE_NAME,
            url: SITE_URL,
            logo: { "@type": "ImageObject", url: absoluteUrl(SITE_LOGO_PATH) }
          },
          mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(`/blog/${post.slug}`) }
        }}
      />
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` }
        ])}
      />
    </main>
  );
}
