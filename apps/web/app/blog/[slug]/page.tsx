import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import ShareButton from "@/components/ShareButton";
import ToolGlyph from "@/components/ToolGlyph";
import ToolLayout from "@/components/ToolLayout";
import { isOptimizableImage } from "@/lib/images";
import {
  getBlogPostBySlug,
  getRelatedBlogPosts,
  getBlogPosts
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
      modifiedTime: post.updatedAt || post.date,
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
  const relatedTools = getToolSlugsForPost(post).flatMap((slug) => getToolBySlug(slug) || []);
  const allPosts = await getBlogPosts();
  const currentIndex = allPosts.findIndex((p) => p.slug === params.slug);
  // The neighbours make sure that every guide is linked from at least one other guide.
  const moreGuides = [allPosts[currentIndex - 1], allPosts[currentIndex + 1], ...relatedPosts].filter(
    (item, index, list) => item && list.findIndex((other) => other?.slug === item.slug) === index
  );

  const url = absoluteUrl(`/blog/${post.slug}`);
  const image = post.image || "/opengraph-image";

  return (
    <ToolLayout
      title={post.title}
      description={post.description}
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title }]}
    >
      <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <article className="min-w-0 max-w-3xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm text-slate-600">
              {post.author},{" "}
              <time dateTime={new Date(post.date).toISOString()}>
                {new Date(post.date).toLocaleDateString("en-US", { timeZone: "UTC", year: "numeric", month: "long", day: "numeric" })}
              </time>
              , {post.readTime}
            </p>
            <ShareButton url={url} title={post.title} />
          </div>
          <div className="relative mt-6 aspect-[2/1] overflow-hidden rounded-xl bg-slate-100">
            <Image
              src={image}
              alt=""
              fill
              priority
              sizes="(min-width: 1024px) 768px, 100vw"
              unoptimized={!isOptimizableImage(image)}
              className="object-cover"
            />
          </div>
          <div className="article mt-8" dangerouslySetInnerHTML={{ __html: contentHtml }} />
        </article>

        <aside className="space-y-8 lg:sticky lg:top-24 lg:self-start">
          {!!relatedTools.length && (
            <section>
              <h2 className="text-lg font-semibold text-ink">Tools for this guide</h2>
              <ul className="mt-3 divide-y divide-slate-200 border-y border-slate-200">
                {relatedTools.map((tool) => (
                  <li key={tool.slug}>
                    <Link href={`/tools/${tool.slug}`} className="flex min-h-12 items-center gap-3 py-2 font-medium text-ink hover:text-primary">
                      <ToolGlyph slug={tool.slug} className="h-5 w-5 shrink-0 text-primary" />
                      {tool.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {!!moreGuides.length && (
            <section>
              <h2 className="text-lg font-semibold text-ink">More guides</h2>
              <ul className="mt-3 space-y-3">
                {moreGuides.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/blog/${item.slug}`}
                      className="block py-1 leading-6 text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-primary"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </aside>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          "@id": `${absoluteUrl(`/blog/${post.slug}`)}#article`,
          headline: post.title.slice(0, 110),
          description: post.seoDescription || post.description,
          image: post.image ? [post.image] : [absoluteUrl("/opengraph-image")],
          datePublished: post.date,
          dateModified: post.updatedAt || post.date,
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
    </ToolLayout>
  );
}
