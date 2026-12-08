import { createFileRoute } from "@tanstack/react-router";
import ComparePage from "../pages/compare";
import { compareHead, loadComparePage } from "../seo/compareHead";

/**
 * A comparison page. Its index state is decided per request in
 * `loadComparePage`: a page whose facts are past 120 days answers `noindex`
 * until they are checked again (see `data/compare/index.ts`).
 */
export const Route = createFileRoute("/compare/best/$slug")({
  loader: ({ params }) => loadComparePage(`/compare/best/${params.slug}`),
  head: ({ loaderData }) => compareHead(loaderData),
  component: CompareRoute,
});

function CompareRoute() {
  const { page } = Route.useLoaderData();
  return <ComparePage page={page} />;
}
