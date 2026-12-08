import type { CAPABILITY_COPY } from "../mcpCapabilities.js";

/**
 * The comparison pages' data model. The plan behind it is local
 * (`docs/compare-pages-plan.md`); what matters here:
 *
 * - Every claim about a provider is a `Fact` with a source and the date it was
 *   checked, including "has an MCP server".
 * - Every date a page renders is collected by `renderedDates` and drives the
 *   120-day rule in `compareIndexState`, so a date cannot be shown unchecked.
 * - A request we could not run says why, instead of showing an invented one.
 */

export type CapabilityKey = keyof typeof CAPABILITY_COPY;

export type Pillar = "alternative" | "mcp" | "best" | "versus";

export type FactRow =
  | "key"
  | "freeTier"
  | "rateLimit"
  | "paidEntry"
  | "mcp"
  | "dataTypes"
  | "history"
  | "commercial"
  | "sources";

export const FACT_ROW_LABELS: Record<FactRow, string> = {
  key: "Signup or key",
  freeTier: "Free tier",
  rateLimit: "Rate limit",
  paidEntry: "Cheapest paid plan",
  mcp: "MCP server",
  dataTypes: "What it covers",
  history: "History on the free tier",
  commercial: "Commercial use on the free tier",
  sources: "Sources covered",
};

export interface Fact {
  /** Key into `providers.ts`. */
  provider: string;
  row: FactRow;
  value: string;
  sourceUrl: string;
  /** ISO date. */
  checkedOn: string;
}

export type Evidence =
  | { source: "planner"; query: string; range: string; on: string }
  | { source: "autocomplete"; seed: string; suggestion: string; on: string }
  | { source: "gsc"; query: string; impressions: number; from: string; to: string }
  | {
      source: "serp";
      test: "A" | "B" | "C";
      query: string;
      top10: string[];
      verdict: string;
      on: string;
    };

export interface ToolCall {
  tool: string;
  arguments: string;
  resultExcerpt: string;
}

export type RequestRow =
  | {
      provider: string;
      status: "ran";
      label: string;
      curl: string;
      response: string;
      /** Credit the provider's terms ask for, printed under the response. */
      attribution?: string;
      ranOn: string;
    }
  | {
      provider: string;
      status: "needs-free-key" | "needs-paid-key";
      label: string;
      docsUrl: string;
      checkedOn: string;
    }
  | {
      provider: string;
      status: "terms-forbid-response";
      label: string;
      curl: string;
      termsUrl: string;
      ranOn: string;
    }
  | {
      provider: string;
      status: "mcp-ran";
      label: string;
      server: string;
      question: string;
      toolCalls: ToolCall[];
      answerExcerpt: string;
      ranOn: string;
    };

export interface McpTool {
  provider: string;
  name: string;
  returns: string;
  readOnlyHint: boolean | null;
  destructiveHint: boolean | null;
  source: "tools/list" | "docs";
  checkedOn: string;
}

export interface Terms {
  provider: string;
  republishing: "allowed" | "attribution" | "forbidden" | "unclear";
  note: string;
  termsUrl: string;
  checkedOn: string;
}

export interface Provider {
  /** Never "mcp" or "best": those are pillar paths. */
  key: string;
  name: string;
  site: string;
  docsUrl: string;
  /** The categories we also serve. Empty means no overlap. */
  overlaps: CapabilityKey[];
  /** Shared facts every page that shows this provider pulls in. */
  facts: Fact[];
}

export interface ProseSection {
  heading: string;
  paragraphs: string[];
}

export interface ComparePage {
  /** Inventory slot, e.g. "P3-13". */
  slot: string;
  /** Empty for a pillar index page, which lives at the pillar's own path. */
  slug: string;
  pillar: Pillar;
  wave: 1 | 2 | 3;
  /** The H1, written for `targetQuery`. */
  title: string;
  /** The `<title>`, when it should differ from the H1. */
  metaTitle?: string;
  description: string;
  targetQuery: string | null;
  evidence: Evidence[];
  parent: "/compare" | "/compare/mcp" | "/compare/best";
  /** The existing page that owns the neighbouring query. */
  ownerLink?: { href: string; label: string };
  /** Other compare page paths. */
  related: string[];
  /** Providers in the fact table, in column order. "alphaday" included. */
  providers: string[];
  /** The two-line answer: when to pick them, when to pick us. */
  verdict: { them: string; us: string };
  lead: string;
  sections: ProseSection[];
  whereTheyWin: string[];
  /** Fact rows to show, in order. Values come from page and provider facts. */
  rows: FactRow[];
  facts: Fact[];
  requests: RequestRow[];
  mcpTools?: McpTool[];
  terms: Terms[];
  /** An MCP config with both servers, when the page has one. */
  together?: { intro: string; config: string };
  /** Published date, ISO. */
  published: string;
}
