"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { isOptimizableImage } from "@/lib/images";
import type { BlogPostSummary } from "@/lib/blog";
import { ArrowRight, Clock, Tag } from "lucide-react";

export default function BlogCard({ post }: { post: BlogPostSummary }) {
  const [imgSrc, setImgSrc] = useState(post.image || "/opengraph-image");

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md transition hover:border-primary hover:shadow-xl">
      {/* Featured Image */}
      <div className="relative h-52 overflow-hidden bg-slate-200">
        <Image
          src={imgSrc}
          alt={`${post.title} - cover image`}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          unoptimized={!isOptimizableImage(imgSrc)}
          onError={() => {
            if (imgSrc !== "/opengraph-image") setImgSrc("/opengraph-image");
          }}
          className="object-cover transition group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        {/* Category and Meta */}
        <div className="mb-4 flex items-center gap-3">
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
        <Link href={`/blog/${post.slug}`} className="group/title mb-3">
          <h3 className="text-lg font-bold leading-snug text-slate-900 transition group-hover/title:text-primary sm:text-base">
            {post.title}
          </h3>
        </Link>

        {/* Excerpt */}
        <p className="mb-6 flex-1 text-sm leading-relaxed text-slate-600 line-clamp-2">
          {post.excerpt}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-200 pt-4">
          <div className="text-xs font-medium text-slate-500">
            {new Date(post.date).toLocaleDateString("en-US", {
              timeZone: "UTC",
              year: "numeric",
              month: "short",
              day: "numeric"
            })}
          </div>
          <Link
            href={`/blog/${post.slug}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-primary transition hover:gap-2 hover:text-indigo-600"
          >
            Read More
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
