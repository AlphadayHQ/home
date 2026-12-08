import type { ComparePage, RequestRow } from "./types";
import { SENTIMENT_PAGES } from "./sentiment";

/**
 * P3 · Best API by data category. Facts checked on 8 December 2026 on each
 * provider's own pricing, docs and terms pages; the requests were run that day.
 */

const ON = "2026-12-08";

const OURS_MARKET: RequestRow = {
  provider: "alphaday",
  status: "ran",
  label: "Alphaday: no key",
  curl: "curl https://api.alphaday.com/market/coins/?limit=2",
  response:
    '{\n  "total": 911,\n  "results": [\n    { "name": "Bitcoin", "ticker": "BTC", "rank": 1, "price": 47643.57,\n      "market_cap": 955835830015.71, "price_percent_change_24h": 2.38,\n      "price_percent_change_7d": -19.02, "ath": 126192.66 },\n    { "name": "Ethereum", "ticker": "ETH", "rank": 2, "price": 1448.64, ... }\n  ]\n}',
  ranOn: ON,
};

const OURS_NEWS: RequestRow = {
  provider: "alphaday",
  status: "ran",
  label: "Alphaday news: no key",
  curl: "curl https://api.alphaday.com/items/news/?limit=2",
  response:
    '{\n  "total": 491700,\n  "results": [\n    { "title": "…", "source": { "name": "Incrypted", "slug": "incrypted_news" },\n      "published_at": "2026-12-08T14:08:00Z", "sentiment": -2, "sentiment_score": "-0.78" },\n    ...\n  ]\n}',
  ranOn: ON,
};

const COINGECKO_KEYLESS: RequestRow = {
  provider: "coingecko",
  status: "ran",
  label: "CoinGecko keyless API",
  curl: 'curl "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd"',
  response: '{ "bitcoin": { "usd": 47598 }, "ethereum": { "usd": 1447.72 }, "solana": { "usd": 59.85 } }',
  attribution: "Data provided by CoinGecko",
  ranOn: ON,
};

const CMC_KEYLESS: RequestRow = {
  provider: "coinmarketcap",
  status: "needs-free-key",
  label:
    "CoinMarketCap keyless API: not run. Both our calls on 8 December were refused with “reached the limit for anonymous access”; a free key lifts it.",
  docsUrl: "https://coinmarketcap.com/api/documentation/pro-api-reference/keyless-public-api",
  checkedOn: ON,
};

const PAPRIKA: RequestRow = {
  provider: "coinpaprika",
  status: "terms-forbid-response",
  label: "CoinPaprika: runs with no key; response not shown, because its terms reserve public display for Enterprise",
  curl: "curl https://api.coinpaprika.com/v1/tickers/btc-bitcoin",
  termsUrl: "https://coinpaprika.com/api/licensing",
  ranOn: ON,
};

const LLAMA: RequestRow = {
  provider: "defillama",
  status: "terms-forbid-response",
  label: "DefiLlama: runs with no key; response not shown, because its terms forbid republishing without consent",
  curl: "curl https://api.llama.fi/v2/chains",
  termsUrl: "https://defillama.com/terms",
  ranOn: ON,
};

const COINDESK: RequestRow = {
  provider: "coindesk",
  status: "needs-paid-key",
  label: "CoinDesk Data: not run. Without a subscription it answers 401, “API key required”.",
  docsUrl: "https://developers.coindesk.com/documentation/data-api/introduction",
  checkedOn: ON,
};

const TERMS = [
  {
    provider: "coingecko",
    republishing: "attribution" as const,
    note: "Shown with attribution to CoinGecko, as its API terms require.",
    termsUrl: "https://www.coingecko.com/en/api_terms",
    checkedOn: ON,
  },
  {
    provider: "coinpaprika",
    republishing: "forbidden" as const,
    note: "Public display needs an Enterprise licence.",
    termsUrl: "https://coinpaprika.com/api/licensing",
    checkedOn: ON,
  },
  {
    provider: "defillama",
    republishing: "forbidden" as const,
    note: "Its terms forbid republishing data without permission; its FAQ calls the API free to use.",
    termsUrl: "https://defillama.com/terms",
    checkedOn: ON,
  },
];

export const BEST_PAGES: ComparePage[] = [
  {
    slot: "P3-1",
    slug: "",
    pillar: "best",
    wave: 1,
    title: "The best crypto APIs, compared",
    metaTitle: "Best crypto APIs compared: free tiers, limits, MCP",
    description:
      "Six crypto data APIs side by side: what each gives free, its rate limits, cheapest paid plan, MCP server and licence, checked on each provider's own pages.",
    targetQuery: "best crypto api",
    evidence: [
      { source: "planner", query: "best crypto api", range: "100–1K", on: "2026-12-07" },
      {
        source: "serp",
        test: "B",
        query: "best crypto api",
        top10: [
          "coinmarketcap.com/api",
          "chainstack.com/best-crypto-apis-for-developers",
          "coinstats.app/blog/best-crypto-api",
          "reddit.com/r/ethdev",
          "qveris.ai/guides/best-free-crypto-data",
          "docs.coingecko.com",
          "altfins.com/knowledge-base",
          "alchemy.com",
        ],
        verdict: "Shares 2 of its top 10 with `crypto api`, which /api keeps; lists rank here.",
        on: ON,
      },
    ],
    parent: "/compare",
    ownerLink: { href: "/api", label: "The Alphaday API" },
    related: ["/compare/best/free-crypto-api-no-key", "/compare/coingecko", "/compare/mcp"],
    providers: ["alphaday", "coingecko", "coinmarketcap", "coinpaprika", "coindesk", "defillama"],
    verdict: {
      them:
        "For prices and market depth, start with CoinGecko or CoinMarketCap: both have usable free plans, keyless endpoints and paid tiers from $29 a month billed yearly. For DeFi, DefiLlama's free endpoints are hard to beat.",
      us: "For everything around the price, Alphaday: news with sentiment, governance, exploits, podcasts, yields. Free with no key, no plan, and an MCP server with 61 read-only tools.",
    },
    lead:
      "There is no single best crypto API, because the good ones are good at different things. Prices, DeFi, derivatives and context each have a clear leader, and their free tiers differ more than their marketing suggests: one of the six below retired its free tier this year, and another stopped answering anonymous calls the day we tested it. Everything here was checked on each provider's own pages on 8 December 2026.",
    sections: [
      {
        heading: "What each one is for",
        paragraphs: [
          "CoinGecko and CoinMarketCap are the market-data defaults: prices, market cap, OHLC, exchanges, categories, and DEX pairs. CoinPaprika covers the same ground on a smaller free plan and adds an events calendar. CoinDesk Data, which was CryptoCompare, is institutional market data: index rates, futures, options, on-chain and news, and no longer sold without a subscription. DefiLlama is DeFi: TVL by protocol and chain, fees, yields, stablecoins, DEX volumes, and on its API plan token unlocks and treasuries.",
          "Alphaday covers what the others leave out: news from 49 outlets with a sentiment score on every article, 133 project blogs, 118 podcast feeds, 121 YouTube channels, Snapshot proposals from 51 DAOs, 59 governance forums, a security exploits feed, events, and DeFi fees, yields and stablecoins. It carries prices for 911 ranked coins as well, but if prices are all you need, one of the first three is deeper.",
        ],
      },
      {
        heading: "Free tiers, read closely",
        paragraphs: [
          "Five of the six answer some calls with no key; only CoinDesk Data doesn't. CoinGecko's keyless API allows about five calls a minute from a shared pool, and CoinGecko says it isn't for production; its free Demo plan, with a key, gives 10,000 call credits a month. CoinMarketCap has had a keyless API since 30 April 2026, but on 8 December both of our anonymous calls were refused with a limit message, and its free Basic plan needs a key: 15,000 credits a month at 50 a minute. CoinPaprika needs no key for 20,000 calls a month per IP, for personal use only.",
          "DefiLlama's free endpoints need no key and publish no number for their rate limit. CoinDesk Data retired its free tier on 21 May 2026; without a subscription its API answers 401. Alphaday has no tiers at all: no key, no account, no plan, and it publishes no rate limit beyond fair use.",
        ],
      },
      {
        heading: "Licence: the line most comparisons skip",
        paragraphs: [
          "Free rarely means free to ship. CoinGecko's Demo plan carries no commercial licence; that starts at Basic, $35 a month billed monthly. CoinPaprika's free plan is personal use only, and showing its data to your own customers needs Enterprise. DefiLlama's FAQ calls the API free to use, while its terms forbid republishing or commercial use without written consent. CoinMarketCap is the generous one: its free Basic plan allows commercial use inside one product with up to 100,000 users, with attribution.",
          "That is also why some responses below aren't shown. We ran each request, and where a provider's terms reserve public display, the page shows the request and links the terms instead of the data.",
        ],
      },
      {
        heading: "Picking one for what you are building",
        paragraphs: [
          "A trading bot or price dashboard needs prices first: CoinGecko or CoinMarketCap on a paid plan, because a bot that loses its feed on a shared keyless pool loses money. A DeFi dashboard needs DefiLlama, and its API plan if it needs token unlocks or treasuries. A research agent, a newsletter pipeline or a Telegram bot that explains why a market moved needs the context: news with sentiment, governance, exploits. That is Alphaday, usually alongside one of the price APIs rather than instead of it.",
        ],
      },
      {
        heading: "MCP servers",
        paragraphs: [
          "All six run an official MCP server, and they are priced very differently. Alphaday's and CoinPaprika's are keyless. CoinGecko runs a keyless one with a shared limit, built around a code tool the agent writes TypeScript for. CoinMarketCap's needs a free key. CoinDesk Data's needs a subscription, and DefiLlama's needs its $300-a-month API plan. The MCP comparison has the detail.",
        ],
      },
    ],
    whereTheyWin: [
      "CoinGecko and CoinMarketCap track many more coins, exchanges and DEX pairs than Alphaday's 911-coin feed, with years of history on paid plans.",
      "CoinDesk Data has futures, options and index rates. Alphaday has no derivatives.",
      "DefiLlama has TVL by protocol and chain, which Alphaday doesn't carry, and a far larger DeFi dataset.",
      "CoinMarketCap's free plan grants a commercial licence in writing; Alphaday publishes no licence terms by plan.",
    ],
    rows: ["key", "freeTier", "rateLimit", "paidEntry", "mcp", "dataTypes", "commercial"],
    facts: [],
    requests: [OURS_MARKET, COINGECKO_KEYLESS, CMC_KEYLESS, PAPRIKA, LLAMA, COINDESK],
    terms: TERMS,
    published: ON,
  },

  {
    slot: "P3-3",
    slug: "free-crypto-api-no-key",
    pillar: "best",
    wave: 1,
    title: "Free crypto APIs with no API key",
    description:
      "Which crypto APIs answer with no key, how far each goes before it throttles, and what the licence allows: five keyless APIs, each request run live.",
    targetQuery: "free crypto api no key",
    evidence: [
      { source: "planner", query: "free crypto api no key", range: "10–100", on: "2026-12-07" },
      {
        source: "serp",
        test: "B",
        query: "free crypto api no key",
        top10: [
          "apipheny.io/free-api",
          "coinstats.app/blog/best-free-crypto-api",
          "coinmarketcap.com/api/keyless",
          "reddit.com/r/learnprogramming",
          "github.com (free APIs list)",
          "mcpmarket.com/server/free-crypto-news",
          "docs.coingecko.com/docs/keyless-public-api",
          "changenow.io/blog",
        ],
        verdict: "Shares 1 of its top 10 with `free crypto api` (owned by /api); lists rank, so it is its own page.",
        on: ON,
      },
    ],
    parent: "/compare/best",
    ownerLink: { href: "/api", label: "The Alphaday API: free, no key" },
    related: ["/compare/best", "/compare/coingecko", "/compare/mcp"],
    providers: ["alphaday", "coingecko", "coinmarketcap", "coinpaprika", "defillama"],
    verdict: {
      them:
        "For prices with no key, CoinGecko's keyless API or CoinPaprika's free plan; for DeFi with no key, DefiLlama's free endpoints. Expect tight limits and personal-use licences.",
      us: "For news, governance, exploits, podcasts and yields with no key, Alphaday: the whole API and its MCP server are keyless, with no plan to outgrow.",
    },
    lead:
      "A crypto API you can call with no key is the fastest way to prototype an agent, a bot or a dashboard: no signup, no secret to store, one `curl`. Five APIs answer that way today, and they differ in how far they go before throttling and in what their licence lets you ship. We ran each request on 8 December 2026.",
    sections: [
      {
        heading: "The five, and how far each goes",
        paragraphs: [
          "Alphaday is keyless end to end: every REST endpoint and all 61 MCP tools, with no paid tier above it. It publishes no rate limit; use is fair-use, and a throttled call gets HTTP 429 with a Retry-After header saying how many seconds to wait.",
          "CoinGecko's keyless public API covers over 50 of its endpoints and 20 on-chain DEX endpoints, at about five calls a minute from a pool shared with everyone else calling it. CoinGecko says it isn't meant for production; the free Demo key raises that to 100 a minute. CoinPaprika needs no key for 20,000 calls a month per IP and 10 a second. DefiLlama's free hosts need no key and say only that they are rate limited.",
          "CoinMarketCap has had a keyless API since 30 April 2026, with 18 standard and 17 DEX endpoints today and no published limit. On 8 December it refused both of our anonymous calls with a message saying the limit for anonymous access had been reached, from an IP that had made a handful of calls that day. Plan on a free key if you plan on CoinMarketCap.",
        ],
      },
      {
        heading: "Testing a keyless API before you depend on it",
        paragraphs: [
          "Keyless limits are rarely published as a number, and they are shared: a keyless pool counts everyone calling from your IP, so a busy office or a CI runner can exhaust it before your code does. Before you build on one, call it in a loop at the rate you expect to need, and read what it sends back when it refuses.",
          "They refuse differently. CoinMarketCap's keyless API answers 429 with error code 1022 and a message telling you to sign in. CoinGecko describes its keyless limit as about five calls a minute that varies with load. Alphaday answers a throttled call with HTTP 429 and a Retry-After header giving the number of seconds to wait. A client that backs off for the time it is told, and treats a 429 as a reason to wait rather than an error, survives all of them.",
        ],
      },
      {
        heading: "What you can ship on it",
        paragraphs: [
          "Keyless is about access, not licence. CoinGecko's keyless docs point to paid plans for commercial licensing, and its free tiers require attribution. CoinPaprika's free plan is personal use only, and showing its data to customers needs Enterprise. DefiLlama's terms forbid republishing or commercial use without written consent, even though its FAQ calls the API free to use.",
          "So a keyless API is a good start and a risky finish. Before a prototype becomes a product, read the provider's terms for the plan you are on, not the one you will buy later.",
        ],
      },
      {
        heading: "Where the keyless tiers differ on history",
        paragraphs: [
          "History is the other quiet limit. CoinGecko's free tiers keep daily and hourly prices for a year. CoinPaprika's free plan keeps daily prices for a year and hourly for only 24 hours. Alphaday doesn't window by plan: its news archive holds more than 491,000 articles, and its market feed carries 24-hour, 7-day and 30-day change on every coin, though not a full price history for each.",
        ],
      },
      {
        heading: "What each covers",
        paragraphs: [
          "CoinGecko, CoinMarketCap and CoinPaprika are prices and market data. DefiLlama is DeFi: TVL, fees, yields, stablecoins and DEX volumes, with token unlocks and treasuries on its paid plan. Alphaday is the context: news from 49 outlets with sentiment, DAO proposals and forums, exploits, podcasts, YouTube, project blogs, events, and DeFi fees, yields and stablecoins, plus prices for 911 ranked coins.",
          "Because they barely overlap, the usual keyless stack is two of them: one for prices, Alphaday for everything that explains them.",
        ],
      },
      {
        heading: "Keyless over MCP",
        paragraphs: [
          "The same holds for agents. Alphaday's MCP server and CoinPaprika's hosted server answer with no key. CoinGecko runs a keyless MCP server with shared limits. CoinMarketCap's MCP server needs a key, and DefiLlama's needs its $300-a-month API plan, so neither is keyless over MCP even where its REST API partly is.",
        ],
      },
    ],
    whereTheyWin: [
      "CoinGecko's and CoinPaprika's keyless prices cover more coins than Alphaday's 911.",
      "DefiLlama's free endpoints carry TVL by protocol and chain, which Alphaday doesn't.",
      "CoinPaprika publishes its keyless limit exactly; Alphaday publishes none.",
    ],
    rows: ["key", "rateLimit", "freeTier", "mcp", "commercial"],
    facts: [],
    requests: [OURS_NEWS, COINGECKO_KEYLESS, PAPRIKA, LLAMA, CMC_KEYLESS],
    terms: TERMS,
    published: ON,
  },

  ...SENTIMENT_PAGES,
];
