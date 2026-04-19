import toolsConfig from "@tools/shared/toolsConfig.json" with { type: "json" };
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
  "color-picker-tool"
]);

async function runTool(slug: string, input: Record<string, unknown>) {
  const config = configs.find((item) => item.slug === slug);
  if (!config) throw new Error("Tool not found");

  const processor = processors[config.processorKey];
  if (!processor) throw new Error("Processor not available");

  return processor(input as any);
}


async function ipFinder(req: any) {
  let ip: any =
    req.headers["cf-connecting-ip"] ||
    req.headers["x-forwarded-for"] ||
    req.headers["x-real-ip"] ||
    req.socket?.remoteAddress ||
    req.ip ||
    null;

  // multiple IP fix
  if (ip && typeof ip === "string" && ip.includes(",")) {
    ip = ip.split(",")[0].trim();
  }

  // IPv6 fix
  if (ip && typeof ip === "string" && ip.includes("::ffff:")) {
    ip = ip.split("::ffff:")[1];
  }

  // ❗ PRIVATE / RESERVED IP CHECK (MAIN FIX)
  const isPrivate =
    !ip ||
    ip === "127.0.0.1" ||
    ip === "::1" ||
    ip.startsWith("192.168.") ||
    ip.startsWith("10.") ||
    ip.startsWith("172.");

  // 👉 agar private IP hai to public IP fetch karo
  if (isPrivate) {
    try {
      const res = await fetch("https://api.ipify.org?format=json");
      const json: any = await res.json();
      ip = json.ip;
    } catch (e) {
      return {
        success: false,
        message: "Unable to detect public IP",
      };
    }
  }

  const endpoint = `http://ip-api.com/json/${encodeURIComponent(
    ip
  )}?fields=status,message,query,country,regionName,city,zip,timezone,isp,org,as,lat,lon`;

  const response = await fetch(endpoint);

  if (!response.ok) {
    return {
      success: false,
      message: "Unable to fetch IP details right now.",
    };
  }

  const data: any = await response.json();

  if (data.status !== "success") {
    return {
      success: false,
      message: `IP lookup failed: ${data.message || "Unknown error"}`,
    };
  }

  return {
    success: true,
    result: [
      `IP: ${data.query}`,
      `Country: ${data.country}`,
      `Region: ${data.regionName}`,
      `City: ${data.city}`,
      `ZIP: ${data.zip}`,
      `Timezone: ${data.timezone}`,
      `ISP: ${data.isp}`,
      `Organization: ${data.org}`,
      `AS: ${data.as}`,
      `Coordinates: ${data.lat}, ${data.lon}`,
    ].join("\n"),
  };
}


export async function genericToolHandler(req: Request, res: Response) {
  const { slug } = req.params;
  const source = String(req.headers["x-traffic-source"] || "direct");
  const body = req.body as Record<string, unknown>;
  const cacheKey = `tool:${slug}:${hashText(JSON.stringify(body))}`;
  const isCacheable = !nonCacheableTools.has(slug);

  if (isCacheable) {
    const cached = await getFromCache(cacheKey);
    if (cached) {
      return res.json({ tool: slug, result: cached, cached: true });
    }
  }

  const result = await runTool(slug, body);
  if (isCacheable) {
    await setToCache(cacheKey, result);
  }
  await trackToolUsage(slug, source, hashText(req.ip || "unknown"));

if (slug === "ip-address-finder") {
  const data = await ipFinder(req);

  return res.json({
    tool: "ip-address-finder",
    ...data,
    cached: false,
  });
}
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
