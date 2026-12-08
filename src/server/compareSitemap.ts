import { COMPARE_PAGES, compareIndexState, comparePath, newestDate } from "../data/compare";
import { belongsInSitemap } from "../seo/indexState";
import { SITE_URL, urlsetXml } from "../seo/sitemapXml";

/**
 * `/sitemaps/compare.xml`, built on request.
 *
 * The comparison pages print dated competitor facts, and a page leaves the
 * index the day any of them passes 120 days (`compareIndexState`). A sitemap
 * written at build would keep listing it until the next deploy, so this one is
 * decided per request from the same function the pages use. It reads no API:
 * the pages are code, so building it costs nothing.
 *
 * `lastmod` is the newest date the page shows: re-checking any fact changes
 * what the page says, so that is when it last changed.
 */

const CACHE_CONTROL = "public, max-age=300, s-maxage=3600, stale-while-revalidate=86400";

export function compareSitemapXml(now: Date = new Date()): string {
  const links = COMPARE_PAGES.filter((page) => belongsInSitemap(compareIndexState(page, now))).map(
    (page) => ({ loc: `${SITE_URL}${comparePath(page)}`, lastmod: newestDate(page) }),
  );
  return urlsetXml(links);
}

export function compareSitemapResponse(now: Date = new Date()): Response {
  return new Response(compareSitemapXml(now), {
    status: 200,
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": CACHE_CONTROL,
    },
  });
}
