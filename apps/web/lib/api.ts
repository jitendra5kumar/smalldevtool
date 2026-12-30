import { API_URL } from "./site";
import { isBrowserOnly, isClientFileTool } from "./processing";
import type { ToolResponse } from "./types";

// Safely below Vercel Functions' 4.5 MB request/response payload cap.
const VERCEL_SAFE_BODY_BYTES = 3_200_000;

export async function generateToolResult(slug: string, payload: Record<string, unknown>): Promise<ToolResponse> {
  if (isClientFileTool(slug)) {
    const { runClientFileTool } = await import("./clientFileTools");
    return { tool: slug, result: await runClientFileTool(slug, payload) };
  }

  if (isBrowserOnly(slug)) {
    const { runBrowserTool } = await import("./browserTools");
    return { tool: slug, result: await runBrowserTool(slug, payload) };
  }

  const isBrowser = typeof window !== "undefined";
  // WebP keeps every colour of a large cut-out within the size limit. The page saves it as PNG.
  let effectivePayload = slug === "image-background-remover" ? { ...payload, format: "webp" } : payload;
  let serializedBody = JSON.stringify(effectivePayload);

  if (isBrowser && serializedBody.length > VERCEL_SAFE_BODY_BYTES) {
    if (typeof payload.imageData === "string" && payload.imageData.startsWith("data:image/")) {
      const { shrinkImagePayloadForApi } = await import("./clientFileTools");
      effectivePayload = await shrinkImagePayloadForApi(effectivePayload, VERCEL_SAFE_BODY_BYTES);
      serializedBody = JSON.stringify(effectivePayload);
    }
  }

  const endpointMap: Record<string, string> = {
    "youtube-title-generator": "/api/tools/generate-title"
  };

  const endpoint = endpointMap[slug] || `/api/tools/${slug}`;

  const response = await fetch(`${API_URL}${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: serializedBody,
    cache: "no-store"
  }).catch(() => {
    throw new Error("Our server could not be reached. Check your internet connection and try again.");
  });

  if (response.status === 429) {
    throw new Error("Too many requests from your connection. Wait a few minutes, then try again.");
  }

  if (response.status === 413) {
    throw new Error(
      "This file is too large for our server, which accepts files up to about 3.3 MB for this tool. Reduce the file size and try again."
    );
  }

  if (!response.ok) {
    const errorPayload = await response.json().catch(() => ({}));
    throw new Error(errorPayload.message || "The server could not complete this run. Please try again in a moment.");
  }

  return response.json();
}
