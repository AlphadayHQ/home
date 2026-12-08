import { comparePath, pagesOwnedBy } from "./compare";

/**
 * Searches an existing page already owns, so no comparison page targets them.
 *
 * Settled by looking at what ranks (8 December 2026): where Google's top ten
 * are product and docs pages, the product page owns the query; where they are
 * lists and comparisons, a comparison page does.
 *
 * The links between the two sides are built from the comparison pages, not
 * from this list: every page that names an owner (`ownerLink`) gets a link back
 * from that owner through `compareLinksFor`, so a link back exists for every
 * page by construction, whatever its index state.
 *
 * `compare-pages.test.ts` fails if a comparison page targets one of these, or
 * if an owner path stops being a page.
 */

export interface QueryOwner {
  query: string;
  owner: string;
}

export const QUERY_OWNERS: readonly QueryOwner[] = [
  { query: "crypto api", owner: "/api" },
  { query: "free crypto api", owner: "/api" },
  { query: "crypto data api", owner: "/api" },
  { query: "crypto news api", owner: "/api/data/news" },
  { query: "best crypto news api", owner: "/api/data/news" },
  { query: "free crypto news api", owner: "/api/data/news" },
  { query: "crypto news feed api", owner: "/api/data/news" },
  { query: "crypto news aggregator api", owner: "/api/data/news" },
  { query: "crypto market data api", owner: "/api/data/market-coins" },
  { query: "crypto price api", owner: "/api/data/market-coins" },
  { query: "stablecoin api", owner: "/api/data/tvl-stablecoins" },
  { query: "crypto calendar api", owner: "/api/data/events" },
  { query: "defi hacks list", owner: "/security/exploits" },
  { query: "crypto developer activity", owner: "/api/data/developer-activity" },
  { query: "crypto mcp", owner: "/mcp" },
  { query: "crypto mcp server", owner: "/mcp" },
  { query: "dao governance api", owner: "/api/data/dao" },
  { query: "crypto exploit api", owner: "/api/data/security-exploits" },
  { query: "defi yield api", owner: "/api/data/tvl-yields" },
  { query: "tvl api", owner: "/api/data/tvl-yields" },
  { query: "crypto fees api", owner: "/api/data/tvl-fees" },
];

/** The comparison pages that link to `owner`, for its "Compared with" block. */
export function compareLinksFor(owner: string): Array<{ href: string; title: string }> {
  return pagesOwnedBy(owner).map((page) => ({ href: comparePath(page), title: page.title }));
}
