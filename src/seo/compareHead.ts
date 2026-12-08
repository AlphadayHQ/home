import { notFound } from "@tanstack/react-router";
import { comparePageAt, compareIndexState } from "../data/compare";
import type { ComparePage } from "../data/compare/types";
import { canonicalFor, seoHead } from "./head";
import { isIndexable, robotsHeader } from "./indexState";
import { setRobotsHeader } from "./robotsHeader";

/**
 * What every comparison route does: find its page, decide its index state on
 * the date of the request (`compareIndexState`), and say so in the header and
 * the head. One function, so the five routes cannot disagree.
 */

export interface CompareLoaderData {
  path: string;
  page: ComparePage;
  indexable: boolean;
}

export function loadComparePage(path: string): CompareLoaderData {
  const page = comparePageAt(path);
  if (!page) throw notFound();
  const state = compareIndexState(page, new Date());
  setRobotsHeader(robotsHeader(state));
  return { path, page, indexable: isIndexable(state) };
}

export function compareHead(loaderData: CompareLoaderData | undefined) {
  if (!loaderData) {
    // Head runs before the loader resolves too. Claim nothing yet.
    return seoHead({
      index: false,
      title: "Crypto APIs compared | Alphaday",
      description: "Crypto data APIs and MCP servers, compared.",
    });
  }
  const { page, path, indexable } = loaderData;
  const title = `${page.metaTitle ?? page.title} | Alphaday`;
  return indexable
    ? seoHead({ index: true, canonical: canonicalFor(path), title, description: page.description })
    : seoHead({ index: false, title, description: page.description });
}
