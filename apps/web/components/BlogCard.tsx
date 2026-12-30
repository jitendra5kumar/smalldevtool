"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { BlogPostSummary } from "@/lib/blog";
import { isOptimizableImage } from "@/lib/images";

export default function BlogCard({ post, priority = false }: { post: BlogPostSummary; priority?: boolean }) {
  const [imgSrc, setImgSrc] = useState(post.image || "/opengraph-image");

  return (
    <article>
      <Link href={`/blog/${post.slug}`} className="group block">
        <span className="relative block aspect-[2/1] overflow-hidden rounded-lg bg-slate-100">
          <Image
            src={imgSrc}
            alt=""
            fill
            priority={priority}
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            unoptimized={!isOptimizableImage(imgSrc)}
            onError={() => setImgSrc("/opengraph-image")}
            className="object-cover"
          />
        </span>
        <h2 className="mt-4 text-lg font-semibold leading-snug text-ink group-hover:text-primary">{post.title}</h2>
      </Link>
      <p className="mt-2 leading-6 text-slate-600">{post.excerpt}</p>
      <p className="mt-2 text-sm text-slate-600">
        {post.category}, {post.readTime}
      </p>
    </article>
  );
}
