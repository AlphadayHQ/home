import type { IndexState } from "../../seo/indexState";
import { COMPARE_BEST, COMPARE_HUB, COMPARE_MCP } from "./paths";
import { PROVIDERS } from "./providers";
import { ALTERNATIVE_PAGES } from "./alternatives";
import { MCP_PAGES } from "./mcp";
import { BEST_PAGES } from "./best";
import type { ComparePage, Fact, Pillar, Provider } from "./types";

/**
 * The comparison pages: lookup, paths and index state.
 *
 * WHY THE INDEX STATE IS DECIDED AT REQUEST TIME
 *
 * Every page prints competitor prices, limits and terms, each with the date it
 * was checked. Those go stale on their own, between deploys. `STATIC_STATES`
 * is read once at module load and `pages.xml` is written at build, so neither
 * could take a stale page out of the index. Each page instead decides when it
 * is served, the way `/research/governance` does with `reportIsIndexable`:
 * past `STALE_AFTER_DAYS` on any date it renders, it answers `on-merit`
 * (served, `noindex`) and leaves the live `/sitemaps/compare.xml` the same day.
 */

export const STALE_AFTER_DAYS = 120;

/** Which waves are open, per pillar. Opening one is a reviewed one-line change. */
export const OPEN_WAVES: Record<Pillar, readonly number[]> = {
  alternative: [1],
  mcp: [1],
  best: [1],
  versus: [],
};

export const COMPARE_PAGES: readonly ComparePage[] = [
  ...MCP_PAGES,
  ...BEST_PAGES,
  ...ALTERNATIVE_PAGES,
];

const PILLAR_BASE: Record<Pillar, string> = {
  alternative: COMPARE_HUB,
  versus: COMPARE_HUB,
  mcp: COMPARE_MCP,
  best: COMPARE_BEST,
};

export const comparePath = (page: Pick<ComparePage, "pillar" | "slug">): string =>
  page.slug ? `${PILLAR_BASE[page.pillar]}/${page.slug}` : PILLAR_BASE[page.pillar];

export const comparePaths = (): string[] => COMPARE_PAGES.map(comparePath);

export const comparePageAt = (path: string): ComparePage | undefined =>
  COMPARE_PAGES.find((page) => comparePath(page) === path);

export const providerBy = (key: string): Provider => {
  const provider = PROVIDERS[key];
  if (!provider) throw new Error(`compare: no provider "${key}"`);
  return provider;
};

/**
 * Every fact a page shows: its own, then the shared facts of each provider in
 * its table for any row the page does not set itself.
 */
export function factsFor(page: ComparePage): Fact[] {
  const own = new Set(page.facts.map((fact) => `${fact.provider}:${fact.row}`));
  const shared = page.providers.flatMap((key) =>
    providerBy(key).facts.filter(
      (fact) => page.rows.includes(fact.row) && !own.has(`${fact.provider}:${fact.row}`),
    ),
  );
  return [...page.facts, ...shared];
}

/** Every date the page renders. The page prints dates only from here. */
export function renderedDates(page: ComparePage): string[] {
  const dates: string[] = factsFor(page).map((fact) => fact.checkedOn);
  for (const row of page.requests) {
    dates.push("ranOn" in row ? row.ranOn : row.checkedOn);
  }
  for (const tool of page.mcpTools ?? []) dates.push(tool.checkedOn);
  for (const terms of page.terms) dates.push(terms.checkedOn);
  return dates;
}

/** The oldest rendered date, which is what the page's "checked" line shows. */
export const oldestDate = (page: ComparePage): string =>
  [...renderedDates(page)].sort()[0] ?? page.published;

/** The newest rendered date: the last day anything on the page was checked, for `lastmod`. */
export const newestDate = (page: ComparePage): string =>
  [...renderedDates(page)].sort().reverse()[0] ?? page.published;

/** When the requests on the page ran: the oldest of their own dates, not the facts'. */
export const requestsDate = (page: ComparePage): string | undefined =>
  page.requests.map((row) => ("ranOn" in row ? row.ranOn : row.checkedOn)).sort()[0];

/** The comparison pages that name `owner` as the page owning the search beside theirs. */
export const pagesOwnedBy = (owner: string): ComparePage[] =>
  COMPARE_PAGES.filter((page) => page.ownerLink?.href === owner);

const DAY_MS = 86_400_000;

const ageInDays = (iso: string, now: Date): number =>
  Math.floor((now.getTime() - Date.parse(`${iso}T00:00:00Z`)) / DAY_MS);

export const isFresh = (page: ComparePage, now: Date): boolean =>
  renderedDates(page).every((date) => ageInDays(date, now) <= STALE_AFTER_DAYS);

export const waveIsOpen = (page: ComparePage): boolean =>
  OPEN_WAVES[page.pillar].includes(page.wave);

export function compareIndexState(page: ComparePage, now: Date): IndexState {
  return waveIsOpen(page) && isFresh(page, now) ? "promoted" : "on-merit";
}

/** The pages of one pillar, for its index page and the hub. Excludes the index itself. */
export const pagesIn = (pillar: Pillar): ComparePage[] =>
  COMPARE_PAGES.filter((page) => page.pillar === pillar && page.slug !== "");

/** Words a reader reads: the lead, the answer, the sections and "where they win". */
export function proseWords(page: ComparePage): number {
  const text = [
    page.lead,
    page.verdict.them,
    page.verdict.us,
    ...page.sections.flatMap((section) => [section.heading, ...section.paragraphs]),
    ...page.whereTheyWin,
    page.together?.intro ?? "",
  ].join(" ");
  return text.split(/\s+/).filter((word) => /[\p{L}\p{N}]/u.test(word)).length;
}
