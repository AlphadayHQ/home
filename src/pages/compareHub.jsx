import React from "react";
import { Layout, Section } from "../shared";
import { LINK } from "../components/PostBody";
import CONFIG from "../config";
import { COMPARE_PAGES, comparePath } from "../data/compare";

/**
 * `/compare`: every comparison page that is promoted today, by pillar. It
 * targets no search of its own; it is the way into the pages that do. Titles
 * and descriptions carry dated facts, so the route passes only the pages whose
 * facts are fresh (`live`), and the hub never repeats a stale one.
 */

const PILLARS = [
  {
    key: "mcp",
    title: "MCP servers",
    intro: "Crypto MCP servers for agents: which need a key, how their tools are shaped, what data sits behind them.",
  },
  {
    key: "best",
    title: "APIs by category",
    intro: "The crypto APIs worth using in each category, with free tiers, limits and licences read closely.",
  },
  {
    key: "alternative",
    title: "Alternatives to one provider",
    intro: "One provider at a time: what it does well, where it stops, and what to use instead.",
  },
];

const CompareHub = ({ live }) => (
  <Layout>
    <Section className="bg-background">
      <div className="mx-auto w-11/12 max-w-5xl pt-24 pb-14">
        <h1 className="max-w-[22ch] font-display text-[clamp(30px,4.6vw,50px)] font-medium leading-[1.05] tracking-tight text-text">
          Crypto APIs and MCP servers, compared
        </h1>
        <p className="mt-6 max-w-160 text-[19px] leading-relaxed text-text-muted">
          Side-by-side comparisons of crypto data APIs and MCP servers, built for people wiring data
          into agents, bots and dashboards. Every fact about another provider is read on its own
          pages and dated, every request is run, and every page says where the other side is better.
        </p>
      </div>
    </Section>

    {PILLARS.map(({ key, title, intro }, index) => {
      const pages = COMPARE_PAGES.filter((page) => page.pillar === key && live.includes(page.slot));
      if (pages.length === 0) return null;
      return (
        <Section key={key} className="bg-background">
          <div
            className={`mx-auto w-11/12 max-w-5xl border-t border-surface-border pt-12 ${index === PILLARS.length - 1 ? "pb-14" : "pb-12"}`}
          >
            <h2 className="font-display text-[26px] font-medium tracking-tight text-text">{title}</h2>
            <p className="mt-2 max-w-160 text-[15px] text-text-muted">{intro}</p>
            <ul className="mt-6 flex flex-col gap-4">
              {pages.map((page) => (
                <li key={page.slot} className="max-w-160">
                  <a href={comparePath(page)} className={`text-[17px] font-medium text-text ${LINK}`}>
                    {page.title}
                  </a>
                  <p className="mt-1 text-[15px] text-text-muted">{page.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </Section>
      );
    })}

    <Section className="bg-background">
      <div className="mx-auto w-11/12 max-w-5xl border-t border-surface-border pt-12 pb-24">
        <p className="text-[17px]">
          <a
            href={CONFIG.api}
            className="font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-primary-hover"
          >
            Start building with the Alphaday API
          </a>
        </p>
        <p className="mt-3 max-w-160 text-[15px] text-text-muted">Free, no signup, no key. REST and MCP.</p>
      </div>
    </Section>
  </Layout>
);

export default CompareHub;
