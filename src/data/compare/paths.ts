/**
 * The comparison pages' fixed paths.
 *
 * Imports nothing, because `scripts/build-sitemap.mjs` reads it under Node's
 * type stripping: the build skips the two pillar index pages, which the live
 * `/sitemaps/compare.xml` lists instead (see `server/compareSitemap.ts`).
 */

export const COMPARE_HUB = "/compare";
export const COMPARE_MCP = "/compare/mcp";
export const COMPARE_BEST = "/compare/best";

/**
 * The pillar index pages carry the largest fact tables, so they can go stale
 * between deploys like any leaf page. They are listed live, never at build.
 */
export const COMPARE_LIVE_HUBS: readonly string[] = [COMPARE_MCP, COMPARE_BEST];
