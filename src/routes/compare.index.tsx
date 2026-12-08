import { createFileRoute } from "@tanstack/react-router";
import CompareHub from "../pages/compareHub";
import { COMPARE_HUB } from "../data/compare/paths";
import { COMPARE_PAGES, compareIndexState } from "../data/compare";
import { canonicalFor, seoHead } from "../seo/head";
import { indexStateFor, isIndexable, robotsHeader } from "../seo/indexState";
import { setRobotsHeader } from "../seo/robotsHeader";

/**
 * `/compare`: the way into every comparison page. Its own index state is
 * static (`STATIC_STATES`) and it is listed at build, so it may only print what
 * stays true: it lists the pages that are promoted on the day it is served.
 * A page whose facts have gone stale drops off the hub the same day it drops
 * out of search, so the hub never shows a stale title or description.
 */
export const Route = createFileRoute("/compare/")({
  loader: () => {
    const state = indexStateFor(COMPARE_HUB);
    setRobotsHeader(robotsHeader(state));
    const now = new Date();
    const live = COMPARE_PAGES.filter((page) => compareIndexState(page, now) === "promoted").map(
      (page) => page.slot,
    );
    return { indexable: isIndexable(state), live };
  },
  head: ({ loaderData }) => {
    const title = "Crypto APIs and MCP servers, compared | Alphaday";
    const description =
      "Crypto data APIs and MCP servers side by side: free tiers, keys, limits, licences and tools, each fact read on the provider's own pages and dated.";
    return loaderData?.indexable
      ? seoHead({ index: true, canonical: canonicalFor(COMPARE_HUB), title, description })
      : seoHead({ index: false, title, description });
  },
  component: CompareHubRoute,
});

function CompareHubRoute() {
  const { live } = Route.useLoaderData();
  return <CompareHub live={live} />;
}
