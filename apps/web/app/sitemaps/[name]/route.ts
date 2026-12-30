import { sitemapFile, sitemapHeaders, sitemapSections } from "@/lib/sitemap";

export const dynamic = "force-static";
export const revalidate = 3600;

export function generateStaticParams() {
  return sitemapSections.map((section) => ({ name: `${section}.xml` }));
}

export async function GET(_request: Request, { params }: { params: { name: string } }) {
  const xml = await sitemapFile(params.name);
  return xml
    ? new Response(xml, { headers: sitemapHeaders })
    : new Response("Not found", { status: 404, headers: { "Content-Type": "text/plain", "X-Robots-Tag": "noindex" } });
}
