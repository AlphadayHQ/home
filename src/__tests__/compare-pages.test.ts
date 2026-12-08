import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createRouter } from "@tanstack/react-router";
import { routeTree } from "../routeTree.gen";
import ComparePage from "../pages/compare";
import { CAPABILITY_COPY } from "../data/mcpCapabilities";
import { MCP_TOOL_COUNT } from "../data/mcpTools";
import { mcpClientPaths } from "../data/mcpClients";
import { capabilityPaths } from "../data/capabilityPages";
import CapabilityPage from "../pages/capability";
import { pageBySlug } from "../data/capabilityPages";
import {
  COMPARE_PAGES,
  OPEN_WAVES,
  STALE_AFTER_DAYS,
  compareIndexState,
  comparePath,
  comparePaths,
  factsFor,
  newestDate,
  requestsDate,
  proseWords,
  providerBy,
  renderedDates,
} from "../data/compare";
import { PROVIDERS } from "../data/compare/providers";
import type { ComparePage as Page } from "../data/compare/types";
import { QUERY_OWNERS, compareLinksFor } from "../data/queryOwners";
import { compareSitemapXml } from "../server/compareSitemap";
import { staticPaths } from "../seo/indexState";
import mcp from "../api/mcp-tools.generated.json";
import spec from "../api/docs-spec.generated.json";

/**
 * The comparison pages. What these pin is what would fail silently: a page
 * chasing a search another page owns, a competitor fact with no source or a
 * date nobody checks, a page that stays in search after its prices go stale,
 * and a page too thin to be worth indexing.
 */

const MIN_WORDS = 700;

/** Slots the plan names so they are never built (Held, Owned, Section, Moved). */
const NEVER_BUILT = new Set([
  "P1-6", "P1-22", "P1-24", "P1-50",
  "P2-2", "P2-5", "P2-6", "P2-10", "P2-11", "P2-12", "P2-13", "P2-14", "P2-15", "P2-17",
  "P2-20", "P2-21", "P2-22", "P2-23", "P2-24", "P2-25", "P2-38", "P2-39", "P2-45", "P2-48",
  "P2-49", "P2-50",
  "P3-2", "P3-4", "P3-5", "P3-6", "P3-7", "P3-8", "P3-9", "P3-10", "P3-11", "P3-12",
  "P3-14", "P3-15", "P3-16", "P3-17", "P3-18", "P3-19", "P3-20", "P3-21", "P3-22",
  "P3-23", "P3-24", "P3-25", "P3-26", "P3-27", "P3-28", "P3-29", "P3-30", "P3-31",
  "P3-32", "P3-33", "P3-34", "P3-35", "P3-46", "P3-47", "P3-48", "P3-49", "P3-50",
  "P4-2", "P4-3", "P4-4", "P4-5", "P4-6", "P4-12", "P4-17", "P4-19", "P4-24", "P4-43",
  "P4-49", "P4-50",
]);

const specPaths = new Set(
  spec.categories.flatMap((category) => category.endpoints.map((endpoint) => endpoint.path)),
);
const toolNames = new Set(mcp.tools.map((tool) => tool.name));

describe("the comparison pages", () => {
  it("each target a search no other page targets", () => {
    const queries = COMPARE_PAGES.map((page) => page.targetQuery).filter(Boolean);
    expect(new Set(queries).size).toBe(queries.length);
    const owned = new Set(QUERY_OWNERS.map((row) => row.query));
    for (const query of queries) expect(owned.has(query as string), `${query} is owned`).toBe(false);
  });

  it("are each at least 700 words of prose", () => {
    for (const page of COMPARE_PAGES) {
      expect(proseWords(page), comparePath(page)).toBeGreaterThanOrEqual(MIN_WORDS);
    }
  });

  it("never fill a slot the plan keeps empty", () => {
    for (const page of COMPARE_PAGES) expect(NEVER_BUILT.has(page.slot), page.slot).toBe(false);
    const slots = COMPARE_PAGES.map((page) => page.slot);
    expect(new Set(slots).size).toBe(slots.length);
  });

  it("have unique paths, none colliding with a pillar index", () => {
    const paths = comparePaths();
    expect(new Set(paths).size).toBe(paths.length);
    for (const key of Object.keys(PROVIDERS)) expect(["mcp", "best"]).not.toContain(key);
  });

  it("carry a title, a description, an answer and where the other side wins", () => {
    for (const page of COMPARE_PAGES) {
      expect(page.title.length, page.slot).toBeGreaterThan(0);
      expect(page.description.length, page.slot).toBeGreaterThan(60);
      expect(page.description.length, page.slot).toBeLessThanOrEqual(170);
      expect(page.verdict.them && page.verdict.us, page.slot).toBeTruthy();
      expect(page.whereTheyWin.length, page.slot).toBeGreaterThan(0);
      expect(page.evidence.length, page.slot).toBeGreaterThan(0);
    }
  });

  it("link only to pages that exist", () => {
    const paths = new Set(comparePaths());
    for (const page of COMPARE_PAGES) {
      expect(page.parent === "/compare" || paths.has(page.parent), page.slot).toBe(true);
      for (const href of page.related) expect(paths.has(href), `${page.slot} → ${href}`).toBe(true);
      if (page.ownerLink) {
        const known = [...staticPaths(), ...paths];
        expect(known, `${page.slot} owner`).toContain(page.ownerLink.href);
      }
    }
  });

  it("name only providers in the registry, and every provider overlaps what we serve correctly", () => {
    const keys = new Set(Object.keys(CAPABILITY_COPY));
    for (const provider of Object.values(PROVIDERS)) {
      for (const overlap of provider.overlaps) expect(keys.has(overlap), provider.key).toBe(true);
    }
    for (const page of COMPARE_PAGES) {
      for (const key of page.providers) expect(() => providerBy(key)).not.toThrow();
      if (page.pillar === "alternative") {
        const subject = page.providers.find((key) => key !== "alphaday") as string;
        expect(providerBy(subject).overlaps.length, page.slot).toBeGreaterThan(0);
      }
      if (page.pillar === "versus") {
        expect(page.providers.some((key) => providerBy(key).overlaps.length > 0), page.slot).toBe(true);
      }
    }
  });

  it("source and date every fact, request, tool and terms record", () => {
    for (const page of COMPARE_PAGES) {
      for (const fact of factsFor(page)) {
        expect(fact.sourceUrl, `${page.slot} ${fact.provider} ${fact.row}`).toMatch(/^https:\/\//);
        expect(fact.checkedOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
      for (const date of renderedDates(page)) expect(date, page.slot).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });

  it("give every MCP page that shows requests at least one call that ran", () => {
    for (const page of COMPARE_PAGES.filter((page) => page.pillar === "mcp" && page.requests.length > 0)) {
      expect(page.requests.some((row) => row.status === "mcp-ran"), page.slot).toBe(true);
    }
  });

  it("state our tool count and read-only claim as the server reports them", () => {
    // The prose says 61 tools, all read-only, and "the other 58" beside three named
    // market tools. A tool added or removed on the server fails here, not in search.
    expect(MCP_TOOL_COUNT).toBe(61);
    expect(mcp.tools).toHaveLength(61);
    for (const tool of mcp.tools as Array<{ name: string; annotations?: { readOnlyHint?: boolean } }>) {
      expect(tool.annotations?.readOnlyHint, tool.name).toBe(true);
    }
    // If this fails, the server's tool count changed: update every "61" (and
    // "the other 58") in src/data/compare/*.ts, then this number.
    const prose = JSON.stringify(COMPARE_PAGES);
    expect(prose).toContain(`${MCP_TOOL_COUNT} read-only tools`);
    expect(prose).toContain(`other ${MCP_TOOL_COUNT - 3} tools`);
  });

  it("only show our requests against paths and tools that exist", () => {
    for (const page of COMPARE_PAGES) {
      for (const row of page.requests) {
        if (row.provider !== "alphaday") continue;
        if (row.status === "mcp-ran") {
          for (const call of row.toolCalls) expect(toolNames.has(call.tool), call.tool).toBe(true);
          continue;
        }
        if (row.status !== "ran") continue;
        const path = new URL(row.curl.match(/https:\/\/[^\s"]+/)?.[0] as string).pathname;
        expect(path.endsWith("/"), path).toBe(true);
        expect(specPaths.has(path), path).toBe(true);
      }
      for (const tool of page.mcpTools ?? []) {
        if (tool.provider === "alphaday") expect(toolNames.has(tool.name), tool.name).toBe(true);
      }
    }
  });

  it("keep every owner page in the site", () => {
    const known = new Set(staticPaths());
    for (const row of QUERY_OWNERS) expect(known.has(row.owner), row.owner).toBe(true);
  });
});

describe("the 120-day rule", () => {
  const base = COMPARE_PAGES.find((page) => page.slot === "P2-4") as Page;
  const at = (iso: string) => new Date(`${iso}T12:00:00Z`);

  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  /** A copy of the page with every date set to `fresh`, and one kind of date set to `stale`. */
  const withDates = (fresh: string, stale: string, kind: string): Page => ({
    ...base,
    providers: ["alphaday"],
    facts: [{ provider: "alphaday", row: "key", value: "x", sourceUrl: "https://alphaday.com", checkedOn: kind === "fact" ? stale : fresh }],
    rows: ["key"],
    requests: [
      { provider: "alphaday", status: "ran", label: "", curl: "", response: "", ranOn: kind === "ran" ? stale : fresh },
      { provider: "alphaday", status: "needs-free-key", label: "", docsUrl: "", checkedOn: kind === "notRun" ? stale : fresh },
      { provider: "alphaday", status: "mcp-ran", label: "", server: "", question: "", toolCalls: [], answerExcerpt: "", ranOn: kind === "mcp" ? stale : fresh },
    ],
    mcpTools: [{ provider: "alphaday", name: "x", returns: "", readOnlyHint: true, destructiveHint: null, source: "docs", checkedOn: kind === "tool" ? stale : fresh }],
    terms: [{ provider: "alphaday", republishing: "allowed", note: "", termsUrl: "", checkedOn: kind === "terms" ? stale : fresh }],
  });

  for (const kind of ["fact", "ran", "notRun", "mcp", "tool", "terms"]) {
    it(`demotes a page when its ${kind} date passes ${STALE_AFTER_DAYS} days, and not before`, () => {
      const page = withDates("2027-01-01", "2026-09-01", kind);
      // 2026-09-01 + 120 days = 2026-12-30.
      expect(compareIndexState(page, at("2026-12-30"))).toBe("promoted");
      expect(compareIndexState(page, at("2026-12-31"))).toBe("on-merit");
    });
  }

  it("demotes every page that shows a shared provider fact once that fact is stale", () => {
    const now = new Date(Date.parse(`${providerBy("coingecko").facts[0].checkedOn}T12:00:00Z`) + 121 * 86_400_000);
    for (const page of COMPARE_PAGES.filter((page) => page.providers.includes("coingecko"))) {
      expect(compareIndexState(page, now), page.slot).toBe("on-merit");
    }
  });

  it("demotes a page whose wave is closed", () => {
    const closed = { ...base, wave: 2 as const };
    expect(OPEN_WAVES.mcp).not.toContain(2);
    expect(compareIndexState(closed, at("2026-12-10"))).toBe("on-merit");
  });

  it("dates the requests by when they ran, and the sitemap by the newest check", () => {
    const page = COMPARE_PAGES.find((page) => page.slot === "P2-4") as Page;
    const mixed: Page = {
      ...page,
      facts: [{ provider: "alphaday", row: "key", value: "x", sourceUrl: "https://alphaday.com", checkedOn: "2026-09-01" }],
      rows: ["key"],
      providers: ["alphaday"],
      requests: page.requests.map((row) => ({ ...row, ranOn: "2026-11-20" }) as never),
      mcpTools: [],
      terms: [],
    };
    expect(requestsDate(mixed)).toBe("2026-11-20");
    expect(newestDate(mixed)).toBe("2026-11-20");
  });

  it("drops a stale page from the live sitemap the same day", () => {
    const fresh = compareSitemapXml(at("2026-12-10"));
    for (const page of COMPARE_PAGES) expect(fresh).toContain(`https://alphaday.com${comparePath(page)}<`);
    const stale = compareSitemapXml(at("2027-06-01"));
    expect(stale).not.toContain("/compare/");
  });

  it("prints only dates the rule checks", () => {
    vi.setSystemTime(at("2026-12-10"));
    for (const page of COMPARE_PAGES) {
      const markup = renderToStaticMarkup(createElement(ComparePage, { page }));
      const printed = [...markup.matchAll(/dateTime="([^"]+)"/g)].map((match) => match[1]);
      const allowed = new Set(renderedDates(page));
      for (const date of printed) expect(allowed.has(date), `${page.slot} prints ${date}`).toBe(true);
    }
  });
});

describe("the comparison routes", () => {
  const router = createRouter({ routeTree });
  const idFor = (pathname: string) => {
    const matches = router.matchRoutes({ pathname, search: {} } as never);
    return matches[matches.length - 1]?.routeId;
  };

  it("resolve /compare and the pillar index pages to their own routes", () => {
    expect(idFor("/compare")).toBe("/compare/");
    expect(idFor("/compare/mcp")).toBe("/compare/mcp/");
    expect(idFor("/compare/best")).toBe("/compare/best/");
  });

  it("serve every page from the route for its pillar", () => {
    for (const page of COMPARE_PAGES) {
      const id = idFor(comparePath(page));
      expect(id, comparePath(page)).not.toBe("/$slug");
      if (page.slug && page.pillar === "mcp") expect(id).toBe("/compare/mcp/$slug");
      if (page.slug && page.pillar === "best") expect(id).toBe("/compare/best/$slug");
      if (page.pillar === "alternative" || page.pillar === "versus") expect(id).toBe("/compare/$slug");
    }
  });
});

describe("the owner pages", () => {
  /** Owner pages that render the "Compared with" block. */
  const rendersComparedWith = (href: string) =>
    href === "/api" ||
    href === "/mcp" ||
    mcpClientPaths().includes(href) ||
    capabilityPaths().includes(href);

  it("link back to every comparison page that names them, by construction", () => {
    for (const page of COMPARE_PAGES) {
      if (!page.ownerLink) continue;
      expect(rendersComparedWith(page.ownerLink.href), `${page.slot} → ${page.ownerLink.href}`).toBe(true);
      expect(compareLinksFor(page.ownerLink.href).map((link) => link.href)).toContain(comparePath(page));
    }
  });

  it("render the link on a capability page, whatever the comparison page's index state", () => {
    const owner = "/api/data/news";
    const markup = renderToStaticMarkup(createElement(CapabilityPage, { page: pageBySlug("news") }));
    for (const page of COMPARE_PAGES.filter((page) => page.ownerLink?.href === owner)) {
      expect(markup).toContain(`href="${comparePath(page)}"`);
    }
  });

  it("render each comparison page's links to its parent and its owner page", () => {
    for (const page of COMPARE_PAGES) {
      const markup = renderToStaticMarkup(createElement(ComparePage, { page }));
      expect(markup, page.slot).toContain(`href="${page.parent}"`);
      if (page.ownerLink) expect(markup, page.slot).toContain(`href="${page.ownerLink.href}"`);
    }
  });
});
