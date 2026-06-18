import { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import BlogCard from "@/components/BlogCard";
import { getBlogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | SmallDevTool - Free Online Tools & Guides",
  description: "Read expert guides, tutorials, and tips about PDF tools, image optimization, design, and productivity. Learn best practices for online tools and web optimization.",
  alternates: {
    canonical: "/blog"
  },
  keywords: ["blog", "guides", "tutorials", "web tools", "productivity tips", "design guides"],
  openGraph: {
    title: "SmallDevTool Blog - Guides & Tutorials",
    description: "Expert guides and tutorials on PDF tools, image optimization, and productivity.",
    type: "website",
    url: "https://smalldevtool.com/blog",
    images: [
      {
        url: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=1200&h=630&fit=crop",
        width: 1200,
        height: 630,
        alt: "SmallDevTool Blog"
      }
    ]
  }
};

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <main className="space-y-16 pb-12 sm:space-y-20 sm:pb-16">
      {/* Header */}
      <header className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="absolute -left-20 top-8 h-60 w-60 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -right-20 top-20 h-60 w-60 rounded-full bg-secondary/10 blur-3xl" />
        <div className="absolute bottom-0 left-0 right-0 h-24 soft-grid opacity-20" />

        <div className="relative mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-white/80 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-primary backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" />
            Expert Guides & Tutorials
          </div>

          <h1 className="mt-6 text-5xl font-bold tracking-tight text-slate-900 sm:text-6xl">
            Learn, Discover, and Master Online Tools
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            Read expert guides, productivity tips, design principles, and tutorials to help you master online tools and optimize your workflow.
          </p>
        </div>
      </header>

      <div className="mx-auto w-full max-w-8xl ">
        {/* Featured Posts Section */}
        <section className="space-y-8">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">✨ Featured Posts</h2>
              <p className="mt-2 text-slate-600">Handpicked articles to help you get the most out of our tools</p>
            </div>
            <Link href="#all-posts" className="text-sm font-semibold text-primary transition hover:text-indigo-600 hover:underline">
              View all →
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {posts
              .filter((post) => post.featured)
              .slice(0, 3)
              .map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="my-16 space-y-6 rounded-2xl border border-slate-200 bg-gradient-to-br from-primary/5 via-secondary/5 to-accent/5 p-8 shadow-md sm:p-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">📧 Stay Updated</p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Subscribe to our newsletter
            </h2>
            <p className="mt-4 text-slate-600">
              Get the latest tutorials, productivity tips, and web tool guides delivered to your inbox weekly.
            </p>
          </div>
          <button className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110 sm:px-8 sm:py-4">
            Subscribe Now
            <ArrowRight className="h-4 w-4" />
          </button>
        </section>

        {/* All Posts Section */}
        <section id="all-posts" className="space-y-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">📚 All Posts</h2>
            <p className="mt-2 text-slate-600">Explore our complete collection of guides and tutorials</p>
          </div>

          <div className="grid gap-8 md:grid-cols-2">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        </section>

        {/* Related Categories */}
        <section className="space-y-8 py-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">🏷️ Browse by Category</h2>
            <p className="mt-2 text-slate-600">Find posts related to your interests</p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {["PDF Tools", "Image Tools", "Text Tools", "Design Tools"].map((category) => (
              <button
                key={category}
                className="rounded-2xl border border-slate-200 bg-white px-6 py-6 text-left transition hover:border-primary hover:bg-primary/5 hover:shadow-md"
              >
                <p className="font-semibold text-slate-900">{category}</p>
                <span className="mt-2 block text-sm text-slate-600">
                  {posts.filter((p) => p.category === category).length} articles
                </span>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "SmallDevTool Blog",
            description: "Expert guides and tutorials on online tools, productivity, and web optimization",
            url: "https://smalldevtool.com/blog",
            blogPost: posts.map((post) => ({
              "@type": "BlogPosting",
              headline: post.title,
              description: post.description,
              image: post.image,
              datePublished: post.date,
              author: {
                "@type": "Person",
                name: post.author
              },
              keywords: post.keywords.join(", ")
            }))
          })
        }}
      />
    </main>
  );
}
