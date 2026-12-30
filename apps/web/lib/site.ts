/** Site-wide constants. Safe to import from scripts, server code and client components. */
export const SITE_NAME = "SmallDevTool";
export const SITE_TAGLINE = "Every digital problem. One simple solution.";
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.smalldevtool.com").replace(/\/$/, "");

/** Google Analytics 4 measurement ID. Anything that is not a valid ID is ignored. */
const gaId = process.env.NEXT_PUBLIC_GA_ID || "";
export const GA_ID = /^G-[A-Z0-9]+$/.test(gaId) ? gaId : "";

/**
 * Backend for tools that cannot run in the browser, and for posts.
 * Set NEXT_PUBLIC_API_URL to use another API, for example http://localhost:8082 in development.
 */
export const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://backend.smalldevtool.com";
