import React from "react";
import { ArrowLeft } from "lucide-react";
import { Layout, Section } from "../shared";
import { CodeBlock } from "../components/ui/CodeBlock";
import { Rich } from "../components/ui/Rich";
import { LINK } from "../components/PostBody";
import { longDate } from "../components/dates";
import CONFIG from "../config";
import { comparePageAt, comparePath, factsFor, oldestDate, pagesIn, providerBy, requestsDate } from "../data/compare";
import { FACT_ROW_LABELS } from "../data/compare/types";
import { COMPARE_BEST, COMPARE_HUB, COMPARE_MCP } from "../data/compare/paths";

/**
 * One comparison page: `/compare/{provider}`, `/compare/mcp/{slug}` or
 * `/compare/best/{slug}`, and the two pillar index pages.
 *
 * In this order: the answer, the facts with their sources, the prose, the
 * requests as they ran, where the other side is better, how to use both, and
 * the way on. Every date printed here comes from `renderedDates` through
 * `oldestDate`, so the page cannot show a date the 120-day rule doesn't check.
 *
 * No logos, no ratings, no review schema: names only, and every claim about a
 * provider links the page it was read on.
 */

const PARENT_LABEL = {
  [COMPARE_HUB]: "All comparisons",
  [COMPARE_MCP]: "Crypto MCP servers",
  [COMPARE_BEST]: "Crypto APIs by category",
};

const H2 = ({ children }) => (
  <h2 className="font-display text-[26px] font-medium tracking-tight text-text">{children}</h2>
);

const Block = ({ children, last = false }) => (
  <Section className="bg-background">
    <div
      className={`mx-auto w-11/12 max-w-5xl border-t border-surface-border pt-12 ${last ? "pb-24" : "pb-14"}`}
    >
      {children}
    </div>
  </Section>
);

const Paragraph = ({ children }) => (
  <p className="text-[17px] leading-relaxed text-text-muted">
    <Rich>{children}</Rich>
  </p>
);

/** Rows are providers, columns are facts; the table scrolls inside itself on a phone. */
const FactTable = ({ page }) => {
  const facts = factsFor(page);
  const at = (provider, row) => facts.find((fact) => fact.provider === provider && fact.row === row);
  return (
    <div className="mt-7 overflow-x-auto">
      <table className="w-full min-w-[720px] border-collapse text-left text-[14.5px]">
        <thead>
          <tr className="border-b border-surface-border text-[12px] font-medium uppercase tracking-widest text-text-muted">
            <th scope="col" className="pb-3 pr-5 font-medium">
              Provider
            </th>
            {page.rows.map((row) => (
              <th key={row} scope="col" className="pb-3 pr-5 font-medium">
                {FACT_ROW_LABELS[row]}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {page.providers.map((key) => {
            const provider = providerBy(key);
            return (
              <tr key={key} className="border-b border-surface-border last:border-b-0">
                <th scope="row" className="py-4 pr-5 align-top font-medium text-text">
                  {provider.name}
                </th>
                {page.rows.map((row) => {
                  const fact = at(key, row);
                  return (
                    <td key={row} className="py-4 pr-5 align-top text-text-muted">
                      {fact ? (
                        <>
                          {fact.value}{" "}
                          <a
                            href={fact.sourceUrl}
                            rel="nofollow noopener"
                            className="whitespace-nowrap text-[12px] uppercase tracking-widest text-text-muted underline decoration-surface-border underline-offset-4 hover:text-text"
                          >
                            Source
                          </a>
                        </>
                      ) : (
                        <span className="text-[13px]">Not stated</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

const Request = ({ row }) => {
  const name = providerBy(row.provider).name;
  if (row.status === "mcp-ran") {
    return (
      <div className="mt-8">
        <h3 className="text-[19px] font-medium text-text">{row.label}</h3>
        <p className="mt-2 text-[15px] text-text-muted">
          Asked of <span className="font-mono text-[13.5px]">{row.server}</span>: “{row.question}”
        </p>
        {row.toolCalls.map((call, index) => (
          <div key={index} className="mt-4 flex flex-col gap-3">
            <p className="text-[14px] uppercase tracking-widest text-text-muted">
              Tool call: <span className="font-mono normal-case tracking-normal">{call.tool}</span>
            </p>
            <div className="rounded-xl border border-surface-border bg-surface p-1.5">
              <CodeBlock code={call.arguments} language={call.arguments.startsWith("{") ? "json" : "typescript"} />
            </div>
            <div className="rounded-xl border border-surface-border bg-surface p-1.5">
              <CodeBlock code={call.resultExcerpt} language="json" />
            </div>
          </div>
        ))}
        <p className="mt-3 text-[15px] text-text-muted">Answer: {row.answerExcerpt}</p>
      </div>
    );
  }
  if (row.status === "needs-free-key" || row.status === "needs-paid-key") {
    return (
      <div className="mt-8">
        <h3 className="text-[19px] font-medium text-text">{name}</h3>
        <p className="mt-2 max-w-160 text-[15px] text-text-muted">
          {row.label}{" "}
          <a href={row.docsUrl} rel="nofollow noopener" className={LINK}>
            Their example
          </a>
        </p>
      </div>
    );
  }
  return (
    <div className="mt-8">
      <h3 className="text-[19px] font-medium text-text">{row.label}</h3>
      <div className="mt-3 rounded-xl border border-surface-border bg-surface p-1.5">
        <CodeBlock code={row.curl} language="bash" />
      </div>
      {row.status === "ran" ? (
        <>
          <div className="mt-3 rounded-xl border border-surface-border bg-surface p-1.5">
            <CodeBlock code={row.response} language="json" />
          </div>
          {row.attribution && <p className="mt-2 text-[13px] text-text-muted">{row.attribution}</p>}
        </>
      ) : (
        <p className="mt-3 text-[15px] text-text-muted">
          <a href={row.termsUrl} rel="nofollow noopener" className={LINK}>
            {name}&rsquo;s terms
          </a>
        </p>
      )}
    </div>
  );
};

const ToolTable = ({ tools }) => (
  <table className="mt-7 w-full border-collapse text-left text-[14.5px]">
    <thead className="max-sm:sr-only">
      <tr className="border-b border-surface-border text-[12px] font-medium uppercase tracking-widest text-text-muted">
        <th scope="col" className="pb-3 pr-5 font-medium">Server</th>
        <th scope="col" className="pb-3 pr-5 font-medium">Tool</th>
        <th scope="col" className="pb-3 pr-5 font-medium">Returns</th>
        <th scope="col" className="pb-3 font-medium">Read-only</th>
      </tr>
    </thead>
    <tbody>
      {tools.map((tool) => (
        <tr
          key={`${tool.provider}:${tool.name}`}
          className="border-b border-surface-border max-sm:flex max-sm:flex-col max-sm:gap-1 max-sm:py-4"
        >
          <td className="align-top text-text-muted sm:py-3 sm:pr-5">{providerBy(tool.provider).name}</td>
          <td className="align-top font-mono text-[13.5px] text-text sm:py-3 sm:pr-5">{tool.name}</td>
          <td className="align-top text-text-muted sm:py-3 sm:pr-5">{tool.returns}</td>
          <td className="align-top text-text-muted sm:py-3">
            {tool.readOnlyHint === null ? "Not marked" : tool.readOnlyHint ? "Yes" : "No"}
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

const ComparePage = ({ page }) => {
  const checked = oldestDate(page);
  const children = page.slug === "" ? pagesIn(page.pillar) : [];
  const runs = page.requests;
  const ran = requestsDate(page);
  return (
    <Layout>
      <Section className="bg-background">
        <div className="mx-auto w-11/12 max-w-5xl pt-24 pb-14">
          <a
            href={page.parent}
            className="mb-7 inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.14em] text-text-muted transition-colors hover:text-text"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            {PARENT_LABEL[page.parent]}
          </a>

          <h1 className="max-w-[24ch] font-display text-[clamp(30px,4.6vw,50px)] font-medium leading-[1.05] tracking-tight text-text">
            {page.title}
          </h1>
          <p className="mt-6 max-w-160 text-[19px] leading-relaxed text-text-muted">
            <Rich>{page.lead}</Rich>
          </p>

          <dl className="mt-10 grid gap-x-10 gap-y-8 border-t border-surface-border pt-8 sm:grid-cols-2">
            <div>
              <dt className="text-[12px] font-medium uppercase tracking-widest text-text-muted">
                Pick them
              </dt>
              <dd className="mt-2 text-[16.5px] leading-relaxed text-text">{page.verdict.them}</dd>
            </div>
            <div>
              <dt className="text-[12px] font-medium uppercase tracking-widest text-text-muted">
                Pick Alphaday
              </dt>
              <dd className="mt-2 text-[16.5px] leading-relaxed text-text">{page.verdict.us}</dd>
            </div>
          </dl>
          <p className="mt-8 text-[13px] text-text-muted">
            Facts checked <time dateTime={checked}>{longDate(checked)}</time> on each provider&rsquo;s
            own pages.
          </p>
        </div>
      </Section>

      <Block>
        <H2>Side by side</H2>
        <p className="mt-2 max-w-160 text-[15px] text-text-muted">
          Each cell links the page it was read on.
        </p>
        <FactTable page={page} />
      </Block>

      <Block>
        <div className="flex max-w-160 flex-col">
          {page.sections.map((section) => (
            <section key={section.heading} className="mt-10 first:mt-0">
              <H2>{section.heading}</H2>
              <div className="mt-5 flex flex-col gap-5">
                {section.paragraphs.map((paragraph) => (
                  <Paragraph key={paragraph}>{paragraph}</Paragraph>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Block>

      {runs.length > 0 && (
        <Block>
          <H2>The requests, as they ran</H2>
          <p className="mt-2 max-w-160 text-[15px] text-text-muted">
            Run on <time dateTime={ran}>{longDate(ran)}</time>. Responses trimmed. Where a
            request needs a key we don&rsquo;t hold, or a provider&rsquo;s terms reserve public
            display, the page says so instead of showing data.
          </p>
          {runs.map((row, index) => (
            <Request key={index} row={row} />
          ))}
        </Block>
      )}

      {page.mcpTools?.length > 0 && (
        <Block>
          <H2>The tools</H2>
          <p className="mt-2 max-w-160 text-[15px] text-text-muted">
            From each server&rsquo;s own tool list. Read-only is the server&rsquo;s{" "}
            <span className="font-mono text-[13.5px]">readOnlyHint</span>, which clients use to decide
            when to ask before running a tool.
          </p>
          <ToolTable tools={page.mcpTools} />
        </Block>
      )}

      <Block>
        <H2>Where they&rsquo;re better</H2>
        <ul className="mt-5 flex max-w-160 list-disc flex-col gap-3 pl-5 text-[17px] leading-relaxed text-text-muted">
          {page.whereTheyWin.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>

        {page.together && (
          <div className="mt-14 max-w-160">
            <H2>Using both</H2>
            <p className="mt-3 text-[16px] text-text-muted">{page.together.intro}</p>
            <div className="mt-5 rounded-xl border border-surface-border bg-surface p-1.5">
              <CodeBlock code={page.together.config} language="bash" />
            </div>
          </div>
        )}

        <p className="mt-14 text-[17px]">
          <a
            href={CONFIG.api}
            className="font-medium text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-primary-hover"
          >
            Start building with the Alphaday API
          </a>
        </p>
      </Block>

      {children.length > 0 && (
        <Block>
          <H2>In this comparison</H2>
          <ul className="mt-5 flex flex-col gap-2.5">
            {children.map((child) => (
              <li key={child.slot} className="max-w-160 text-[16px]">
                <a href={comparePath(child)} className={`font-medium text-text ${LINK}`}>
                  {child.title}
                </a>
              </li>
            ))}
          </ul>
        </Block>
      )}

      <Block last>
        <ul className="flex flex-col gap-2.5">
          {page.ownerLink && (
            <li className="text-[16px]">
              <a href={page.ownerLink.href} className={`font-medium text-text ${LINK}`}>
                {page.ownerLink.label}
              </a>
            </li>
          )}
          {page.related.map((href) => (
            <li key={href} className="text-[16px]">
              <RelatedLink href={href} />
            </li>
          ))}
          <li className="text-[16px]">
            <a href={page.parent} className={`font-medium text-text ${LINK}`}>
              {PARENT_LABEL[page.parent]}
            </a>
          </li>
        </ul>
        <p className="mt-8 max-w-160 text-[13px] text-text-muted">
          How we checked: every fact about another provider was read on that provider&rsquo;s own
          pricing, docs or terms page, and every request was run, on the date shown. Where a
          provider&rsquo;s own pages disagree, the table says so. Facts older than 120 days take this
          page out of search until they are checked again.
        </p>
      </Block>
    </Layout>
  );
};

const RelatedLink = ({ href }) => {
  const title = relatedTitle(href);
  return (
    <a href={href} className={`font-medium text-text ${LINK}`}>
      {title}
    </a>
  );
};

/** A related compare path's title, from the data, so a renamed page can't leave a stale label. */
export function relatedTitle(href) {
  if (href === COMPARE_HUB) return PARENT_LABEL[COMPARE_HUB];
  return comparePageAt(href)?.title ?? href;
}

export default ComparePage;
