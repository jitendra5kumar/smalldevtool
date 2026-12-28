"use client";

import Link from "next/link";
import BlogCard from "./BlogCard";
import type { BlogPostSummary } from "@/lib/blog";

export default function BlogSidebar({ relatedPosts, currentPost }: { relatedPosts: BlogPostSummary[]; currentPost: BlogPostSummary }) {
  return (
    <aside className="space-y-6">
      {/* Related Posts Widget */}
      {relatedPosts.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md">
          <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-slate-900">
            📖 Related Posts
          </h3>
          <div className="space-y-3">
            {relatedPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group block rounded-lg border border-transparent bg-slate-50 p-3 transition hover:border-primary hover:bg-primary/5"
              >
                <p className="text-xs font-semibold text-slate-500">{post.category}</p>
                <h4 className="mt-1 line-clamp-2 text-sm font-semibold text-slate-900 transition group-hover:text-primary">
                  {post.title}
                </h4>
                <p className="mt-2 text-xs text-slate-500">{post.readTime}</p>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* About & Keywords */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md">
        <h3 className="mb-4 text-lg font-bold text-slate-900">📌 Article Keywords</h3>
        <div className="flex flex-wrap gap-2">
          {currentPost.keywords.slice(0, 5).map((keyword) => (
            <span
              key={keyword}
              className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary"
            >
              {keyword}
            </span>
          ))}
        </div>
      </div>

      {/* CTA Box */}
      <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-primary/10 to-secondary/10 p-6 shadow-md">
        <h3 className="mb-3 font-bold text-slate-900">💡 Pro Tip</h3>
        <p className="mb-4 text-sm text-slate-700">
          Explore our free online tools mentioned in this article to put these tips into practice.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-primary to-secondary px-4 py-2 text-xs font-semibold text-white transition hover:brightness-110"
        >
          View All Tools →
        </Link>
      </div>

      {/* Share Widget */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md">
        <h3 className="mb-4 text-lg font-bold text-slate-900">✨ Share This</h3>
        <div className="space-y-2">
          <button
            onClick={() => {
              const url = `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.smalldevtool.com"}/blog/${currentPost.slug}`;
              window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(currentPost.title)}`, "_blank");
            }}
            className="w-full rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
          >
            Share on Twitter
          </button>
          <button
            onClick={() => {
              const url = `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.smalldevtool.com"}/blog/${currentPost.slug}`;
              window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`, "_blank");
            }}
            className="w-full rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
          >
            Share on LinkedIn
          </button>
          <button
            onClick={() => {
              const url = `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.smalldevtool.com"}/blog/${currentPost.slug}`;
              window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, "_blank");
            }}
            className="w-full rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
          >
            Share on Facebook
          </button>
        </div>
      </div>
    </aside>
  );
}
