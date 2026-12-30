import { sitemapHeaders, sitemapIndex } from "@/lib/sitemap";

export const dynamic = "force-static";
export const revalidate = 3600;

export async function GET() {
  return new Response(await sitemapIndex(), { headers: sitemapHeaders });
}
