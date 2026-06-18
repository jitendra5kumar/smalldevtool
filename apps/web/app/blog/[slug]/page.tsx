import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import BlogPostContent from "@/components/BlogPostContent";
import BlogSidebar from "@/components/BlogSidebar";
import {
  getBlogPostBySlug,
  getRelatedBlogPosts,
  getBlogPosts
} from "@/lib/blog";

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
      description: "The blog post you're looking for doesn't exist."
    };
  }

  return {
    title: post.seoTitle,
    description: post.seoDescription,
    alternates: {
      canonical: `/blog/${post.slug}`
    },
    keywords: post.keywords,
    authors: [{ name: post.author }],
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      url: `https://smalldevtool.com/blog/${post.slug}`,
      images: [
        {
          url: post.image,
          width: 1200,
          height: 630,
          alt: post.title
        }
      ],
      publishedTime: post.date,
      authors: [post.author]
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [post.image]
    }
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

  const relatedPosts = await getRelatedBlogPosts(params.slug, 3);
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
    <BlogPostContent post={post} />
  </div>

  {/* Sidebar */}
  <aside className="hidden h-fit lg:block">
    <div className="sticky top-24">
      <BlogSidebar relatedPosts={relatedPosts} currentPost={post} />
    </div>
  </aside>

</div>
      </div>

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
            Explore our collection of free online tools mentioned in this article and start being more productive today.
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.description,
            image: post.image,
            datePublished: post.date,
            author: {
              "@type": "Person",
              name: post.author
            },
            keywords: post.keywords.join(", "),
            articleBody: post.content
          })
        }}
      />
    </main>
  );
}
