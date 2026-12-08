import type { ComparePage, RequestRow } from "./types";
import { NEWS_ALTERNATIVES } from "./newsAlternatives";

/**
 * P1 · Provider alternatives: one provider per page, at `/compare/{provider}`.
 * Each page targets the one query the evidence supports, and says plainly where
 * the provider is the better choice.
 */

const ON = "2026-12-08";

const OURS_MARKET: RequestRow = {
  provider: "alphaday",
  status: "ran",
  label: "Alphaday: no key",
  curl: "curl https://api.alphaday.com/market/coins/?limit=2",
  response:
    '{\n  "total": 911,\n  "results": [\n    { "name": "Bitcoin", "rank": 1, "price": 47643.57, "market_cap": 955835830015.71,\n      "volume": 28715428551.51, "price_percent_change_24h": 2.38,\n      "price_percent_change_7d": -19.02, "price_percent_change_30d": -36.67,\n      "high_24h": 48261.82, "low_24h": 46076.59, "ath": 126192.66 },\n    ...\n  ]\n}',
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

const COINDESK_401: RequestRow = {
  provider: "coindesk",
  status: "ran",
  label: "CoinDesk Data, without a subscription",
  curl: 'curl "https://data-api.coindesk.com/index/cc/v1/latest/tick?market=ccix&instruments=BTC-USD"',
  response: '{ "Data": {}, "Err": { "type": 2, "message": "API key required, please refer to the documentation at https://developers.coindesk.com/", "http_status_code": 401 } }',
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

const CRYPTOCOMPARE_401: RequestRow = {
  provider: "coindesk",
  status: "ran",
  label: "CryptoCompare's old API host, without a key",
  curl: 'curl "https://min-api.cryptocompare.com/data/price?fsym=BTC&tsyms=USD"',
  response: '{ "Data": {}, "Err": { "type": 2, "message": "API key required, please refer to the documentation at https://developers.coindesk.com/", "http_status_code": 401 } }',
  ranOn: ON,
};

const COINGECKO_TERMS = {
  provider: "coingecko",
  republishing: "attribution" as const,
  note: "Shown with attribution to CoinGecko, as its API terms require.",
  termsUrl: "https://www.coingecko.com/en/api_terms",
  checkedOn: ON,
};

export const ALTERNATIVE_PAGES: ComparePage[] = [
  {
    slot: "P1-1",
    slug: "coingecko",
    pillar: "alternative",
    wave: 1,
    title: "CoinGecko API alternatives, and where Alphaday fits",
    metaTitle: "CoinGecko API alternatives: free tiers, keyless access, MCP",
    description:
      "CoinGecko's API against CoinMarketCap, CoinPaprika and Alphaday: free tiers, keyless access, licences and MCP servers, checked on each provider's own pages.",
    targetQuery: "coingecko api alternative",
    evidence: [
      { source: "planner", query: "coingecko api alternative", range: "10–100", on: "2026-12-07" },
      { source: "planner", query: "coingecko api free", range: "100–1K", on: "2026-12-07" },
      {
        source: "serp",
        test: "C",
        query: "coingecko api alternative",
        top10: [
          "alchemy.com/dapps/alternatives",
          "datarade.ai/data-providers",
          "faun.dev/toolbox/alternatives",
          "reddit.com/r/solana",
          "docs.mobula.io/blog",
          "g2.com/products/coingecko-api/competitors",
          "apipheny.io/best-cryptocurrency-api",
          "coingecko.com/learn",
        ],
        verdict: "All third-party lists.",
        on: ON,
      },
    ],
    parent: "/compare",
    ownerLink: { href: "/api/data/market-coins", label: "Alphaday's market coins API" },
    related: ["/compare/mcp/coingecko-mcp-server", "/compare/best", "/compare/best/free-crypto-api-no-key"],
    providers: ["coingecko", "alphaday", "coinmarketcap", "coinpaprika"],
    verdict: {
      them:
        "If you need CoinGecko's depth of coins, exchanges, NFTs and DEX pools, the closest alternative is CoinMarketCap, which allows commercial use on its free plan. CoinPaprika is the keyless option for personal projects.",
      us: "If you came to CoinGecko for prices and need the context around them too, Alphaday adds news with sentiment, governance, exploits and DeFi yields, with prices for 911 coins, free and keyless.",
    },
    lead:
      "Most people looking for a CoinGecko API alternative have hit one of three walls: the rate limit, the commercial licence, or data CoinGecko doesn't carry. Each has a different answer. We checked CoinGecko against three alternatives on their own pricing, docs and terms pages on 8 December 2026, and ran each request.",
    sections: [
      {
        heading: "If the wall is the rate limit",
        paragraphs: [
          "CoinGecko's keyless public API allows about five calls a minute from a pool shared with everyone else using it, and CoinGecko says it isn't meant for production. The free Demo plan, with a key, gives 10,000 call credits a month at 100 calls a minute. Above that, Basic costs $35 a month billed monthly or $29 billed yearly, for 100,000 credits.",
          "CoinMarketCap's free Basic plan gives 15,000 credits a month at 50 calls a minute, and its keyless API needs no account, though on 8 December it refused both of our anonymous calls. CoinPaprika's free plan needs no key at all, for 20,000 calls a month per IP at 10 a second. Alphaday publishes no rate limit and has no plans; use is fair-use, and a throttled call is told when to retry.",
        ],
      },
      {
        heading: "If the wall is the licence",
        paragraphs: [
          "This is the one most comparisons skip. CoinGecko's Demo plan carries no commercial licence, which starts at Basic, and every free tier requires attribution. CoinPaprika's free plan is personal use only, and showing its data to your customers needs Enterprise. CoinMarketCap is the exception: its free Basic plan allows commercial use inside one product with up to 100,000 users, with attribution.",
          "So if you are shipping a product on a free tier, CoinMarketCap's terms are the most permissive of the three market-data APIs. Read them for your own case before you rely on that.",
        ],
      },
      {
        heading: "If the wall is the data",
        paragraphs: [
          "CoinGecko is excellent at markets: prices, market cap, OHLC, categories, exchanges, derivatives, NFTs, treasuries, and DEX pools through GeckoTerminal. What it doesn't carry is the context: what the news is saying, what a DAO is voting on, whether a protocol was just exploited, what the podcasts are discussing.",
          "That is where Alphaday is an alternative and not a copy. Its API covers news from 49 outlets with a sentiment score on every article, 133 project blogs, 118 podcast feeds, 121 YouTube channels, live Snapshot proposals from 51 DAOs, 59 governance forums, a security exploits feed with a written record per incident, and DeFi fees, yields and stablecoins. It also carries prices, market cap, volume and 24-hour, 7-day and 30-day change for 911 ranked coins, so a dashboard that needs the top of the market and the story behind it can run on one API.",
        ],
      },
      {
        heading: "Moving prices from CoinGecko to Alphaday, or not",
        paragraphs: [
          "If the top of the market is all you show, the move is small. `/market/coins/` returns coins by rank with price, market cap, volume, 24-hour high and low, all-time high and low, and change over 24 hours, 7 days and 30 days already computed, so a movers board is a sort, not a history walk. Each row carries its own `updated_at`; read it before treating a long-tail coin as current.",
          "If you show the long tail, exchange tickers, OHLC candles or DEX pools, stay on CoinGecko and add Alphaday beside it for the news, governance and security context.",
        ],
      },
      {
        heading: "Over MCP",
        paragraphs: [
          "CoinGecko's official MCP server is two tools, `search_docs` and `execute`: the agent writes TypeScript against CoinGecko's SDK and the server runs it. Alphaday's server is 61 typed, read-only tools, and CoinMarketCap's is 12 typed tools behind a free key. The MCP comparison runs the same question through CoinGecko's server and ours.",
        ],
      },
    ],
    whereTheyWin: [
      "CoinGecko tracks far more coins than Alphaday's 911, plus exchanges, NFTs, derivatives, treasuries and DEX pools.",
      "CoinGecko's paid plans give years of price history; Alphaday's market feed is a current snapshot with three change windows.",
      "CoinGecko publishes its limits, plans and licence terms exactly. Alphaday publishes no rate limit.",
    ],
    rows: ["key", "freeTier", "rateLimit", "paidEntry", "commercial", "mcp", "dataTypes"],
    facts: [],
    requests: [COINGECKO_KEYLESS, CMC_KEYLESS, OURS_MARKET],
    terms: [COINGECKO_TERMS],
    published: ON,
  },

  {
    slot: "P1-4",
    slug: "coindesk",
    pillar: "alternative",
    wave: 1,
    title: "CoinDesk API: the free tier is gone. Here are the free alternatives",
    metaTitle: "CoinDesk API free tier retired: free alternatives",
    description:
      "CoinDesk Data, formerly CryptoCompare, ended free API access on 21 May 2026. What changed, and the free APIs that cover its news and price data.",
    targetQuery: "coindesk api free",
    evidence: [
      { source: "planner", query: "coindesk api free", range: "10–100", on: "2026-12-07" },
      { source: "planner", query: "cryptocompare api key", range: "100–1K", on: "2026-12-07" },
      {
        source: "serp",
        test: "C",
        query: "coindesk api free",
        top10: [
          "developers.coindesk.com/documentation",
          "developers.coindesk.com",
          "data.coindesk.com/blogs/changes-to-coindesk-data-indices-api-free-tier-access",
          "publicapis.io/coin-desk-api",
          "spark.money/tools/crypto-api-pricing",
          "rapidapi.com/collection/coindesk-api",
        ],
        verdict: "Three or more third-party results.",
        on: ON,
      },
    ],
    parent: "/compare",
    ownerLink: { href: "/api/data/news", label: "Alphaday's crypto news API" },
    related: ["/compare/best", "/compare/best/free-crypto-api-no-key", "/compare/coingecko"],
    providers: ["coindesk", "alphaday", "coingecko", "coinpaprika"],
    verdict: {
      them:
        "If you need CoinDesk's index rates, futures or options, there is no free substitute: talk to CoinDesk Data, or to an institutional provider. For prices alone, CoinGecko's free plans are the nearest replacement.",
      us: "If you used CryptoCompare's free tier for crypto news and prices, Alphaday covers both with no key: news from 49 outlets with sentiment, and prices for 911 coins.",
    },
    lead:
      "CoinDesk Data, the API that was CryptoCompare, stopped serving accounts without a subscription on 21 May 2026. CryptoCompare's developer site now redirects to CoinDesk's, and its old API host answers with the same error. If you are searching for its free tier, it is gone: without a key the API now answers 401, and the pricing page sends you to a contact form. Here is what changed, and which free APIs cover what most people used it for.",
    sections: [
      {
        heading: "What changed",
        paragraphs: [
          "CoinDesk Data announced on 17 April 2026 that free access would end, and on 21 May accounts without a subscription lost API access. We confirmed it on 8 December: a request without a key returns 401 with the message that an API key is required. CoinDesk's developer docs still say in places that most endpoints are available on a free tier, which is now out of date. An old integration still holding a free CryptoCompare key now gets that 401 instead of data: a monitor that watches HTTP status will catch it, and one that swallows errors will simply go quiet.",
          "Paid access is sold by contract. There is no public price list; the old pricing page redirects to a contact form. CoinDesk Data also runs an MCP server with 44 tools across spot, index, futures, options, news and on-chain data, and it needs a CoinDesk API key too.",
        ],
      },
      {
        heading: "What most people used the free tier for",
        paragraphs: [
          "For years CryptoCompare's free key was the default for two things: a crypto news feed and simple price lookups. Neither needs CoinDesk Data's institutional depth, and both now have free replacements.",
          "For news, Alphaday's API returns articles from 49 crypto outlets, deduplicated and tagged by project, with a sentiment score on every article and more than 491,000 articles in the archive. There is no key, no account and no plan. The same API carries project blogs, podcasts, YouTube, DAO proposals and a security exploits feed, which CryptoCompare's news endpoint never did.",
          "For prices, CoinGecko's free Demo plan gives 10,000 call credits a month, and its keyless API allows about five calls a minute for testing. CoinPaprika needs no key for 20,000 calls a month per IP, for personal use. Alphaday also carries prices, market cap and 24-hour, 7-day and 30-day change for 911 ranked coins.",
        ],
      },
      {
        heading: "Moving a news integration to Alphaday",
        paragraphs: [
          "The news endpoint is `/items/news/` on api.alphaday.com, with no key. Results come newest first, in pages, and every article carries its title, link, source name and slug, publication time, and, on most articles, a sentiment value from −2 to 2 with a decimal score beside it.",
          "Two filters trip people up when they move over. `?sources=` takes the source's slug, such as `decrypt_news`, not its display name; a wrong name returns nothing rather than an error, so check `source.slug` on any article to find it. `?tags=` matches a project's keywords, not an exact slug, so `?tags=arbitrum` returns coverage that mentions Arbitrum. Over MCP, the same feed is the `get_news` tool, and `get_news_summary` returns an AI-written briefing over the whole corpus, optionally focused on one project.",
        ],
      },
      {
        heading: "What has no free replacement",
        paragraphs: [
          "CoinDesk Data's index and reference rates, its futures and options data and its on-chain datasets are institutional products, and nothing free matches them. If your product depended on those, the realistic options are a CoinDesk Data contract or another institutional provider. Alphaday has no derivatives and no index rates.",
        ],
      },
      {
        heading: "Licence after the switch",
        paragraphs: [
          "Check the licence as well as the price. CoinGecko's free plans require attribution and grant no commercial licence; that starts at Basic, $35 a month billed monthly. CoinPaprika's free plan is personal use only. CoinMarketCap's free Basic plan allows commercial use inside one product with up to 100,000 users. Alphaday has one plan, and it is free.",
        ],
      },
    ],
    whereTheyWin: [
      "CoinDesk Data has index rates, futures, options and on-chain datasets that no free API replaces, Alphaday included.",
      "Its data goes back to 2013 across exchanges, at institutional grade.",
      "Its MCP server's 44 tools reach derivatives and index data that Alphaday's 61 tools don't.",
    ],
    rows: ["key", "freeTier", "paidEntry", "mcp", "dataTypes", "commercial"],
    facts: [],
    requests: [COINDESK_401, CRYPTOCOMPARE_401, OURS_NEWS, COINGECKO_KEYLESS],
    terms: [COINGECKO_TERMS],
    published: ON,
  },

  ...NEWS_ALTERNATIVES,
];
