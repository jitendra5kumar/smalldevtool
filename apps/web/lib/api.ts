import { canRunClientSide, isBrowserOnly } from "./processing";
import { ToolResponse } from "./types";

// Set NEXT_PUBLIC_API_URL to use another API, for example http://localhost:8082 in development.
export const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://backend.smalldevtool.com";

// Safely below Vercel Functions' 4.5 MB request/response payload cap.
const VERCEL_SAFE_BODY_BYTES = 3_200_000;

export async function generateToolResult(slug: string, payload: Record<string, unknown>): Promise<ToolResponse> {
  if (isBrowserOnly(slug)) {
    const { runBrowserTool } = await import("./browserTools");
    return { tool: slug, result: await runBrowserTool(slug, payload) };
  }

  const isBrowser = typeof window !== "undefined";
  let effectivePayload = payload;
  let serializedBody = JSON.stringify(effectivePayload);

  if (isBrowser && serializedBody.length > VERCEL_SAFE_BODY_BYTES) {
    if (canRunClientSide(slug)) {
      const { runClientFileTool } = await import("./clientFileTools");
      const result = await runClientFileTool(slug, payload);
      return { tool: slug, result };
    }

    if (typeof payload.imageData === "string" && payload.imageData.startsWith("data:image/")) {
      const { shrinkImagePayloadForApi } = await import("./clientFileTools");
      effectivePayload = await shrinkImagePayloadForApi(payload, VERCEL_SAFE_BODY_BYTES);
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
  });

  if (response.status === 413) {
    if (isBrowser && canRunClientSide(slug)) {
      const { runClientFileTool } = await import("./clientFileTools");
      const result = await runClientFileTool(slug, payload);
      return { tool: slug, result };
    }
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
