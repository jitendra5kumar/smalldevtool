import { cache } from "react";
import { blogPosts, type BlogPost } from "./blogPosts";

export { blogPosts, type BlogPost };
import { API_URL } from "./site";

// Every page that reads blog data is rebuilt at most once per this period (ISR). The shortest
// period on a page wins, so a low value here also rebuilds all tool pages that often.
const BLOG_REVALIDATE_SECONDS = 3600;
const BLOG_TIMEOUT_MS = 10_000;

/** The part of a post that cards and links need. Keeps full articles out of the browser payload. */
export type BlogPostSummary = Omit<BlogPost, "content">;

export function toBlogSummary(post: BlogPost): BlogPostSummary {
  const { slug, title, description, excerpt, author, date, readTime, category, featured, image, keywords, seoTitle, seoDescription } = post;
  return { slug, title, description, excerpt, author, date, readTime, category, featured, image, keywords, seoTitle, seoDescription };
}

function fetchBlogApi(path: string) {
  return fetch(`${API_URL}/api/blogs${path}`, {
    next: { revalidate: BLOG_REVALIDATE_SECONDS },
    signal: AbortSignal.timeout(BLOG_TIMEOUT_MS)
  });
}

export const getBlogPostBySlug = cache(async (slug: string): Promise<BlogPost | undefined> => {
  // The list already holds complete posts, so a request per article is only needed for older ones.
  const { posts, remoteSlugs } = await loadBlogPosts();
  const listed = posts.find((post) => post.slug === slug);
  if (listed && remoteSlugs.has(slug)) return listed;

  try {
    const res = await fetchBlogApi(`/${encodeURIComponent(slug)}`);
    if (res.ok) return (await res.json()) as BlogPost;
  } catch (e) {
    // ignore and fallback to built-in posts
  }

  return listed;
});

export async function getBlogPosts(): Promise<BlogPost[]> {
  return (await loadBlogPosts()).posts;
}

// cache() shares one result between generateMetadata, the page and its helpers.
const loadBlogPosts = cache(async (): Promise<{ posts: BlogPost[]; remoteSlugs: Set<string> }> => {
  let remote: BlogPost[] = [];

  try {
    const res = await fetchBlogApi("?published=true");
    if (res.ok) {
      const json = await res.json();
      if (Array.isArray(json.items)) remote = json.items as BlogPost[];
      else if (Array.isArray(json)) remote = json as BlogPost[];
    }
  } catch (e) {
    // ignore and fallback to built-in posts
  }

  // Merge API posts with the built-in posts (API wins on duplicate slugs). Previously an empty
  // API response hid every built-in post from the blog, sitemap and internal links.
  const bySlug = new Map<string, BlogPost>();
  for (const post of blogPosts) bySlug.set(post.slug, post);
  for (const post of remote) bySlug.set(post.slug, post);

  const posts = Array.from(bySlug.values()).sort((a, b) => {
    const diff = new Date(b.date).getTime() - new Date(a.date).getTime();
    return Number.isNaN(diff) ? 0 : diff;
  });
  return { posts, remoteSlugs: new Set(remote.map((post) => post.slug)) };
});

export async function getFeaturedBlogPosts(): Promise<BlogPost[]> {
  const posts = await getBlogPosts();
  return posts.filter((post) => post.featured).slice(0, 3);
}

export async function getBlogPostsByCategory(category: string): Promise<BlogPost[]> {
  const posts = await getBlogPosts();
  return posts.filter((post) => post.category === category);
}

export async function getRelatedBlogPosts(slug: string, limit: number = 3): Promise<BlogPost[]> {
  const posts = await getBlogPosts();
  const post = posts.find((p) => p.slug === slug);
  if (!post) return [];

  // Same category first, then the newest other posts, so every article links to `limit` others.
  const others = posts.filter((p) => p.slug !== slug);
  return [
    ...others.filter((p) => p.category === post.category),
    ...others.filter((p) => p.category !== post.category)
  ].slice(0, limit);
}
