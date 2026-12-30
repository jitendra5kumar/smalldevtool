import { createHash, timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";
import { NextResponse } from "next/server";

/**
 * Called by the backend after it published or changed a post, so that the blog and the sitemaps
 * are fresh at once and not after an hour. Answers 404 until REVALIDATE_TOKEN is set.
 */
export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_TOKEN;
  if (!secret) return NextResponse.json({ message: "Not found" }, { status: 404 });

  const digest = (value: string) => createHash("sha256").update(value).digest();
  const given = (request.headers.get("authorization") || "").replace(/^Bearer /, "");
  if (!timingSafeEqual(digest(given), digest(secret))) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

  for (const path of ["/", "/blog", "/sitemap.xml"]) revalidatePath(path);
  revalidatePath("/blog/[slug]", "page");
  revalidatePath("/tools/[slug]", "page");
  revalidatePath("/sitemaps/[name]", "page");
  return NextResponse.json({ revalidated: true });
}
