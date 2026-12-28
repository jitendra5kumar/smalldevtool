"use client";

import Image from "next/image";
import type { BlogPostSummary } from "@/lib/blog";
import { isOptimizableImage } from "@/lib/images";
import { Clock, Tag, Share2, Copy } from "lucide-react";
import { useState } from "react";

export default function BlogPostContent({ post, contentHtml }: { post: BlogPostSummary; contentHtml: string }) {
  const [copied, setCopied] = useState(false);
  const [imgSrc, setImgSrc] = useState(post.image || "/opengraph-image");

  const copyLink = () => {
    const url = `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.smalldevtool.com"}/blog/${post.slug}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article className="mx-auto max-w-8xl space-y-8 sm:space-y-12">
      {/* Header */}
      <header className="space-y-6 pb-8 sm:pb-12">
        {/* Meta */}
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
            <Tag className="h-3 w-3" />
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500">
            <Clock className="h-3.5 w-3.5" />
            {post.readTime}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          {post.title}
        </h1>

        {/* Description */}
        <p className="text-lg text-slate-600 leading-relaxed">
          {post.description}
        </p>

        {/* Post Meta */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6 sm:gap-6">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-slate-900">By {post.author}</p>
            <p className="text-sm text-slate-500">
              <time dateTime={new Date(post.date).toISOString()}>
                {new Date(post.date).toLocaleDateString("en-US", {
                  timeZone: "UTC",
                  year: "numeric",
                  month: "long",
                  day: "numeric"
                })}
              </time>
            </p>
          </div>
          <button
            onClick={copyLink}
            className="inline-flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-200"
            title="Copy article link"
          >
            {copied ? (
              <>
                <Copy className="h-4 w-4" />
                Copied!
              </>
            ) : (
              <>
                <Share2 className="h-4 w-4" />
                Share
              </>
            )}
          </button>
        </div>
      </header>

      {/* Featured Image */}
      <div className="relative aspect-[2/1] w-full overflow-hidden rounded-2xl bg-slate-200 shadow-lg">
        <Image
          src={imgSrc}
          alt={`${post.title} - featured image`}
          fill
          priority
          sizes="(min-width: 1024px) 880px, 100vw"
          unoptimized={!isOptimizableImage(imgSrc)}
          onError={() => {
            if (imgSrc !== "/opengraph-image") setImgSrc("/opengraph-image");
          }}
          className="object-cover"
        />
      </div>

      {/* Content */}
      <div className="prose prose-lg max-w-none dark:prose-invert">
        <style
          // Raw CSS: as a text child, React escapes its quotes on the server and hydration fails.
          dangerouslySetInnerHTML={{
            __html: `
          .prose {
            --tw-prose-body: #475569;
            --tw-prose-headings: #1e293b;
            --tw-prose-lead: #75818a;
            --tw-prose-links: #6366f1;
            --tw-prose-bold: #1e293b;
            --tw-prose-counters: #64748b;
            --tw-prose-bullets: #cbd5e1;
            --tw-prose-hr: #e2e8f0;
            --tw-prose-quotes: #6b7280;
            --tw-prose-quote-borders: #e5e7eb;
            --tw-prose-captions: #6b7280;
            --tw-prose-code: #d41159;
            --tw-prose-pre-code: #e2e8f0;
            --tw-prose-pre-bg: #1e293b;
            --tw-prose-th-borders: #d1d5db;
            --tw-prose-td-borders: #e5e7eb;
          }

          .prose-raw {
            white-space: pre-wrap;
            word-wrap: break-word;
            font-family: inherit;
            line-height: 1.8;
            color: #475569;
          }

          .prose-raw > div {
            margin-top: 1.5em;
            margin-bottom: 1.5em;
          }

          .prose-raw > div:first-child {
            margin-top: 0;
          }

          .prose-html {
            color: #475569;
            line-height: 1.8;
          }

          .prose-html h1 {
            font-size: 2.25rem;
            font-weight: bold;
            margin-top: 2rem;
            margin-bottom: 1rem;
            color: #1e293b;
          }

          .prose-html h2 {
            font-size: 1.875rem;
            font-weight: bold;
            margin-top: 1.5rem;
            margin-bottom: 1rem;
            color: #1e293b;
          }

          .prose-html h3 {
            font-size: 1.5rem;
            font-weight: bold;
            margin-top: 1.25rem;
            margin-bottom: 0.75rem;
            color: #1e293b;
          }

          .prose-html p {
            margin-top: 1.25rem;
            margin-bottom: 1.25rem;
          }

          .prose-html strong, .prose-html b {
            font-weight: bold;
            color: #1e293b;
          }

          .prose-html em, .prose-html i {
            font-style: italic;
          }

          .prose-html ul, .prose-html ol {
            margin-top: 1.25rem;
            margin-bottom: 1.25rem;
            padding-left: 1.75rem;
          }

          .prose-html li {
            margin-top: 0.5rem;
            margin-bottom: 0.5rem;
          }

          .prose-html blockquote {
            border-left: 4px solid #e2e8f0;
            padding-left: 1rem;
            margin: 1.5rem 0;
            color: #6b7280;
            font-style: italic;
          }

          .prose-html code {
            background-color: #f1f5f9;
            color: #d41159;
            padding: 0.125rem 0.375rem;
            border-radius: 0.25rem;
            font-family: monospace;
            font-size: 0.875em;
          }

          .prose-html pre {
            background-color: #1e293b;
            color: #e2e8f0;
            padding: 1rem;
            border-radius: 0.5rem;
            overflow-x: auto;
            margin: 1.5rem 0;
          }

          .prose-html pre code {
            background-color: transparent;
            color: inherit;
            padding: 0;
          }

          .prose-html a {
            color: #6366f1;
            text-decoration: underline;
            transition: color 0.2s;
          }

          .prose-html a:hover {
            color: #4f46e5;
          }

          .prose-html img {
            max-width: 100%;
            height: auto;
            border-radius: 0.5rem;
            margin: 1.5rem 0;
          }

          .prose-html table {
            width: 100%;
            border-collapse: collapse;
            margin: 1.5rem 0;
          }

          .prose-html th, .prose-html td {
            border: 1px solid #d1d5db;
            padding: 0.75rem;
            text-align: left;
          }

          .prose-html th {
            background-color: #f3f4f6;
            font-weight: bold;
            color: #1e293b;
          }

          .prose-html hr {
            border: none;
            border-top: 1px solid #e2e8f0;
            margin: 2rem 0;
          }
        `
          }}
        />
        <div className="prose-html" dangerouslySetInnerHTML={{ __html: contentHtml }} />
      </div>

      {/* Keywords */}
      {post.keywords.length > 0 && (
        <div className="border-t border-slate-200 pt-8 sm:pt-12">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-500">
            📌 Related Keywords
          </h3>
          <div className="flex flex-wrap gap-2">
            {post.keywords.map((keyword) => (
              <span
                key={keyword}
                className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-200"
              >
                {keyword}
              </span>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}

