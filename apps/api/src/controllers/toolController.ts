import toolsConfig from "@tools/shared/toolsConfig.json" with { type: "json" };
import { isIP } from "node:net";
import { Request, Response } from "express";
import { getFromCache, setToCache } from "../services/cacheService.js";
import { processors } from "../services/toolProcessors.js";
import { hashText } from "../utils/hash.js";
import { trackToolUsage, getTrendingTools } from "../services/analyticsService.js";

const configs = toolsConfig as Array<{
  slug: string;
  processorKey: string;
}>;

const nonCacheableTools = new Set([
  "password-generator",
  "random-number-generator",
  "username-generator",
  "random-name-generator",
  "fake-address-generator",
  "fake-email-generator",
  "text-to-speech",
  "hashtag-generator",
  "instagram-caption-generator",
  "instagram-hashtag-generator",
  "instagram-bio-generator",
  "ip-address-finder",
  "website-uptime-checker",
  "http-header-checker",
  "password-strength-checker",
  "bcrypt-generator",
  "ssl-checker",
  "dns-lookup-tool",
  "pdf-to-word-converter",
  "word-to-pdf-converter",
  "pdf-to-jpg-converter",
  "jpg-to-pdf-converter",
  "pdf-compressor",
  "merge-pdf",
  "online-pdf-editor",
  "excel-to-pdf-converter",
  "powerpoint-to-pdf-converter",
  "markdown-to-html-converter",
  "business-name-generator",
  "image-compressor",
  "image-resizer",
  "image-cropper",
  "jpg-to-png-converter",
  "png-to-jpg-converter",
  "image-to-base64-converter",
  "base64-to-image-converter",
  "favicon-generator",
  "image-color-picker",
  "image-background-remover",
  "color-picker-tool",
  "md5-hash-generator",
  "youtube-title-generator",
  "youtube-tag-generator",
  "seo-title-generator"
]);

async function runTool(slug: string, input: Record<string, unknown>) {
  const config = configs.find((item) => item.slug === slug);
  if (!config) throw new Error("Tool not found");

  const processor = processors[config.processorKey];
  if (!processor) throw new Error("Processor not available");

  return processor(input as any);
}

function getVisitorIp(req: Request): string {
  const header = (name: string) => String(req.headers[name] || "").split(",")[0].trim();
  // CDN and proxy headers come first because they carry the visitor's address.
  const ip =
    header("cf-connecting-ip") ||
    header("x-client-ip") ||
    header("x-forwarded-for") ||
    header("x-real-ip") ||
    req.socket?.remoteAddress ||
    req.ip ||
    "";
  return ip.replace(/^::ffff:/, "");
}

/** Looks up the address typed by the user, or the visitor's own address when the field is empty. */
async function lookupIp(req: Request, requestedIp: string) {
  const ip = requestedIp || getVisitorIp(req);

  if (!isIP(ip)) {
    return requestedIp
      ? "Please enter a valid IPv4 or IPv6 address, for example 8.8.8.8."
      : "We could not detect your public IP address. Type an IP address to look it up.";
  }
  if (isPrivateIP(ip)) {
    return `${ip} is a private or local address, so it has no public location or ISP details.`;
  }

  return runTool("ip-address-finder", { ip });
}

// Private IP checker
function isPrivateIP(ip: string): boolean {
  return (
    ip.startsWith("192.168.") ||
    ip.startsWith("10.") ||
    ip.startsWith("172.") && (() => {
      const second = parseInt(ip.split(".")[1]);
      return second >= 16 && second <= 31;
    })() ||
    ip.startsWith("127.") ||
    ip === "::1" ||
    /^(fc|fd|fe80)/i.test(ip)
  );
}

export async function genericToolHandler(req: Request, res: Response) {
  const { slug } = req.params;
  const source = String(req.headers["x-traffic-source"] || "direct");
  const body = req.body as Record<string, unknown>;
  const isCacheable = !nonCacheableTools.has(slug);
  // Uploads are never cached, so do not hash several megabytes for nothing.
  const cacheKey = isCacheable ? `tool:${slug}:${hashText(JSON.stringify(body))}` : "";

  if (isCacheable) {
    const cached = await getFromCache(cacheKey);
    if (cached) {
      return res.json({ tool: slug, result: cached, cached: true });
    }
  }

  const result =
    slug === "ip-address-finder" ? await lookupIp(req, String(body.ip || "").trim()) : await runTool(slug, body);
  if (isCacheable) {
    await setToCache(cacheKey, result);
  }
  // Usage statistics must never make a successful tool run fail.
  await trackToolUsage(slug, source, hashText(req.ip || "unknown")).catch((error) =>
    console.error("Usage tracking failed", error)
  );

  return res.json({ tool: slug, result, cached: false });
}
export async function generateTitleHandler(req: Request, res: Response) {
  req.params.slug = "youtube-title-generator";
  return genericToolHandler(req, res);
}

export async function passwordGeneratorHandler(req: Request, res: Response) {
  req.params.slug = "password-generator";
  return genericToolHandler(req, res);
}

export async function jsonFormatterHandler(req: Request, res: Response) {
  req.params.slug = "json-formatter";
  return genericToolHandler(req, res);
}

export async function trendingToolsHandler(_req: Request, res: Response) {
  const cacheKey = "analytics:trending:10";
  const cached = await getFromCache(cacheKey);

  if (cached) {
    return res.json({ data: cached, cached: true });
  }

  const data = await getTrendingTools(10);
  await setToCache(cacheKey, data);

  return res.json({ data, cached: false });
}
