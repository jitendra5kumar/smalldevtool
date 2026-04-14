import { ToolResponse } from "./types";

// Default to the local API server in development (port 8082),
// otherwise use NEXT_PUBLIC_API_URL if provided.
export const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://smalldevtool.com";

export async function generateToolResult(slug: string, payload: Record<string, unknown>): Promise<ToolResponse> {
  const endpointMap: Record<string, string> = {
    "youtube-title-generator": "/api/tools/generate-title",
    "password-generator": "/api/tools/password-generator",
    "json-formatter": "/api/tools/json-formatter"
  };

  const endpoint = endpointMap[slug] || `/api/tools/${slug}`;

  const response = await fetch(`${API_URL}${endpoint}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    cache: "no-store"
  });

  if (!response.ok) {
    const errorPayload = await response.json().catch(() => ({}));
    throw new Error(errorPayload.message || "Failed to generate tool output");
  }

  return response.json();
}
