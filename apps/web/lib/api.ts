import { canRunClientSide, runClientFileTool, shrinkImagePayloadForApi } from "./clientFileTools";
import { ToolResponse } from "./types";

// Default to the local API server in development (port 8082),
// otherwise use NEXT_PUBLIC_API_URL if provided.
export const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://smalldevtool.com";

// Safely below Vercel Functions' 4.5 MB request/response payload cap.
const VERCEL_SAFE_BODY_BYTES = 3_200_000;

export async function generateToolResult(slug: string, payload: Record<string, unknown>): Promise<ToolResponse> {
  const isBrowser = typeof window !== "undefined";
  let effectivePayload = payload;
  let serializedBody = JSON.stringify(effectivePayload);

  if (isBrowser && serializedBody.length > VERCEL_SAFE_BODY_BYTES) {
    if (canRunClientSide(slug)) {
      const result = await runClientFileTool(slug, payload);
      return { tool: slug, result };
    }

    if (typeof payload.imageData === "string" && payload.imageData.startsWith("data:image/")) {
      effectivePayload = await shrinkImagePayloadForApi(payload, VERCEL_SAFE_BODY_BYTES);
      serializedBody = JSON.stringify(effectivePayload);
    }
  }

  const endpointMap: Record<string, string> = {
    "youtube-title-generator": "/api/tools/generate-title",
    "password-generator": "/api/tools/password-generator",
    "json-formatter": "/api/tools/json-formatter"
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
      const result = await runClientFileTool(slug, payload);
      return { tool: slug, result };
    }
    throw new Error(
      "File is too large for server processing (max ~3.3 MB on cloud functions). Please compress the file first."
    );
  }

  if (!response.ok) {
    const errorPayload = await response.json().catch(() => ({}));
    throw new Error(errorPayload.message || "Failed to generate tool output");
  }

  return response.json();
}
