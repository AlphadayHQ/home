import type { Fact, FactRow, Provider } from "./types";

/**
 * Every provider the comparison pages name, with the facts several pages
 * share. Each fact was read on the provider's own pricing, docs or terms page
 * on the date it carries; `compareIndexState` demotes any page that shows one
 * once it is more than 120 days old, so re-checking a provider here refreshes
 * every page that names it.
 *
 * Only what the provider states. Where its own pages disagree with each other,
 * the fact says so rather than picking one.
 */

const CHECKED = "2026-12-08";

const fact = (provider: string, row: FactRow, value: string, sourceUrl: string): Fact => ({
  provider,
  row,
  value,
  sourceUrl,
  checkedOn: CHECKED,
});

const provider = (
  key: string,
  name: string,
  site: string,
  docsUrl: string,
  overlaps: Provider["overlaps"],
  rows: Array<[FactRow, string, string]>,
): Provider => ({
  key,
  name,
  site,
  docsUrl,
  overlaps,
  facts: rows.map(([row, value, url]) => fact(key, row, value, url)),
});

const ALPHADAY_API = "https://alphaday.com/api";
const ALPHADAY_MCP = "https://alphaday.com/mcp";

export const PROVIDERS: Record<string, Provider> = {
  alphaday: provider(
    "alphaday",
    "Alphaday",
    "https://alphaday.com",
    ALPHADAY_API,
    [
      "news",
      "news-summary",
      "blogs",
      "podcasts",
      "videos",
      "events",
      "dao",
      "forum",
      "keywords",
      "market-coins",
      "coin-categories",
      "developer-activity",
      "exchanges",
      "onchain-dexes",
      "security-exploits",
      "tvl-fees",
      "tvl-stablecoins",
      "tvl-yields",
      "kasandra",
      "fear-greed",
    ],
    [
      ["key", "None. No signup, no key, on the REST API and the MCP server.", ALPHADAY_API],
      ["freeTier", "Everything is free. There is no paid tier.", ALPHADAY_API],
      ["rateLimit", "Not published. A throttled call gets HTTP 429 with a Retry-After header giving the seconds to wait.", ALPHADAY_API],
      ["paidEntry", "None.", ALPHADAY_API],
      [
        "mcp",
        "Hosted at https://api.alphaday.com/mcp, streamable HTTP, no key. 61 tools, every one marked read-only.",
        ALPHADAY_MCP,
      ],
      [
        "dataTypes",
        "News from 49 outlets with per-article sentiment, project blogs, podcasts, YouTube, DAO proposals and forums, events, security exploits, DeFi fees, yields and stablecoins, coin prices, fear & greed, developer activity.",
        ALPHADAY_API,
      ],
      ["history", "Full archive: 491,000+ news articles. No windowing by plan.", ALPHADAY_API],
      ["commercial", "Not restricted by plan; there is one plan.", ALPHADAY_API],
      ["sources", "49 news outlets, 133 project blogs, 118 podcast feeds, 121 YouTube channels, 51 DAOs, 59 forums.", ALPHADAY_API],
    ],
  ),

  coingecko: provider(
    "coingecko",
    "CoinGecko",
    "https://www.coingecko.com",
    "https://docs.coingecko.com",
    ["market-coins", "coin-categories", "exchanges", "onchain-dexes"],
    [
      [
        "key",
        "Demo plan needs an account and key. A keyless public API also exists: no key, about 5 calls a minute from a shared pool, 'not recommended for production'.",
        "https://docs.coingecko.com/docs/keyless-public-api",
      ],
      [
        "freeTier",
        "Demo: $0, 10,000 call credits a month, attribution required.",
        "https://www.coingecko.com/en/api/pricing",
      ],
      ["rateLimit", "Demo: 100 calls a minute. Keyless: about 5 a minute, shared.", "https://www.coingecko.com/en/api/pricing"],
      [
        "paidEntry",
        "Basic: $35 a month billed monthly, or $29 a month billed yearly. 100,000 credits, 2 years of history, commercial licence.",
        "https://www.coingecko.com/en/api/pricing",
      ],
      [
        "mcp",
        "Official. Hosted keyless at https://mcp.api.coingecko.com/mcp (shared limits) and keyed at mcp.pro-api.coingecko.com; local npm @coingecko/coingecko-mcp needs a key. Two tools, execute and search_docs: the agent writes TypeScript against CoinGecko's SDK.",
        "https://docs.coingecko.com/ai-integration/mcp-server",
      ],
      [
        "dataTypes",
        "Prices, market cap, OHLC, categories, exchanges, derivatives, NFTs, treasuries, trending; on-chain DEX pools through GeckoTerminal.",
        "https://docs.coingecko.com/demo/reference/endpoint-overview",
      ],
      ["history", "Demo: daily and hourly for 1 year, 5-minute for 1 day.", "https://www.coingecko.com/en/api/pricing"],
      [
        "commercial",
        "No commercial licence on Demo; it starts at Basic.",
        "https://www.coingecko.com/en/api/pricing",
      ],
    ],
  ),

  coinmarketcap: provider(
    "coinmarketcap",
    "CoinMarketCap",
    "https://coinmarketcap.com",
    "https://coinmarketcap.com/api/documentation/v1/",
    ["market-coins", "exchanges", "fear-greed", "news"],
    [
      [
        "key",
        "Basic plan needs signup and a key. Keyless since 30 April 2026, with 18 standard and 17 DEX endpoints today.",
        "https://coinmarketcap.com/api/documentation/pro-api-reference/keyless-public-api",
      ],
      ["freeTier", "Basic: free, 15,000 credits a month.", "https://coinmarketcap.com/api/pricing/"],
      ["rateLimit", "Basic: 50 requests a minute. Keyless: no number published.", "https://coinmarketcap.com/api/pricing/"],
      [
        "paidEntry",
        "Builder: $35 a month billed monthly, or $29 billed yearly. 150,000 credits, 3 years of daily history.",
        "https://coinmarketcap.com/api/pricing/",
      ],
      [
        "mcp",
        "Official, hosted at https://mcp.coinmarketcap.com/mcp with a key (a free account works). 12 tools. A pay-per-call variant charges 0.01 USDC a call.",
        "https://coinmarketcap.com/api/documentation/ai-agent-hub/mcp/",
      ],
      [
        "dataTypes",
        "Prices, listings, OHLCV, exchanges, DEX pairs, global metrics, fear & greed, content and news, derivatives.",
        "https://coinmarketcap.com/api/documentation/v1/",
      ],
      ["history", "Basic: daily quotes for 1 year, intraday for 1 month.", "https://coinmarketcap.com/api/pricing/"],
      [
        "commercial",
        "Allowed on Basic, inside one product with up to 100,000 users.",
        "https://coinmarketcap.com/api/pricing/",
      ],
    ],
  ),

  coinpaprika: provider(
    "coinpaprika",
    "CoinPaprika",
    "https://coinpaprika.com",
    "https://docs.coinpaprika.com",
    ["market-coins", "events", "exchanges"],
    [
      ["key", "None on the free plan: 'No key, no account, no card'.", "https://coinpaprika.com/api/pricing/"],
      ["freeTier", "20,000 calls a month per IP, 2,000 assets, personal use only.", "https://coinpaprika.com/api/pricing/"],
      ["rateLimit", "10 requests a second per IP.", "https://coinpaprika.com/api/pricing/"],
      ["paidEntry", "Starter: $99 a month. 400,000 calls, all assets, 5 years of daily history.", "https://coinpaprika.com/api/pricing/"],
      [
        "mcp",
        "Official, hosted at https://mcp.coinpaprika.com/streamable-http, no key. 27 tools.",
        "https://coinpaprika.com/api/agents",
      ],
      ["dataTypes", "Tickers, market cap, OHLCV, events, exchanges, markets.", "https://docs.coinpaprika.com"],
      ["history", "Daily for 1 year, hourly for 24 hours.", "https://coinpaprika.com/api/pricing/"],
      ["commercial", "Not on the free plan. Showing the data to customers needs Enterprise.", "https://coinpaprika.com/api/licensing"],
    ],
  ),

  coindesk: provider(
    "coindesk",
    "CoinDesk Data",
    "https://data.coindesk.com",
    "https://developers.coindesk.com/documentation/data-api/introduction",
    ["news", "market-coins"],
    [
      [
        "key",
        "A paid subscription. The free tier was retired on 21 May 2026.",
        "https://data.coindesk.com/blogs/changes-to-coindesk-data-indices-api-free-tier-access",
      ],
      [
        "freeTier",
        "None since 21 May 2026: accounts without a subscription lost API access.",
        "https://data.coindesk.com/blogs/changes-to-coindesk-data-indices-api-free-tier-access",
      ],
      ["rateLimit", "Set per subscription; not published.", "https://developers.coindesk.com/documentation/data-api/introduction"],
      ["paidEntry", "Not published. The pricing page redirects to a contact form.", "https://developers.coindesk.com/pricing/"],
      [
        "mcp",
        "Official, hosted at https://mcp.coindesk.com/mcp. Sign-in and a CoinDesk API key. 44 tools, 1 of them for news.",
        "https://mcp.coindesk.com/",
      ],
      [
        "dataTypes",
        "Index and reference rates, spot, futures, options, on-chain, social, news, market cap.",
        "https://developers.coindesk.com/documentation/data-api/introduction",
      ],
    ],
  ),

  defillama: provider(
    "defillama",
    "DefiLlama",
    "https://defillama.com",
    "https://api-docs.defillama.com",
    ["tvl-fees", "tvl-stablecoins", "tvl-yields", "security-exploits", "market-coins"],
    [
      ["key", "None on the free endpoints.", "https://api-docs.defillama.com/llms.txt"],
      [
        "freeTier",
        "31 free endpoints: TVL, prices, stablecoins, yields, DEX volumes, fees and revenue. Its docs list hacks, unlocks and treasuries as API-plan endpoints, but the free host still answered /hacks with no key on 8 December.",
        "https://api-docs.defillama.com/llms.txt",
      ],
      ["rateLimit", "Rate limited; no number published.", "https://docs.llama.fi/pro-api"],
      [
        "paidEntry",
        "API plan: $300 a month. The $49 Pro plan does not include API access.",
        "https://docs.llama.fi/pro-api",
      ],
      [
        "mcp",
        "Official, hosted at https://mcp.defillama.com/mcp. Needs the $300 API plan. 28 tools per its README, 23 per its API docs.",
        "https://github.com/DefiLlama/defillama-skills",
      ],
      [
        "dataTypes",
        "DeFi: TVL by protocol and chain, prices, stablecoins, yields, DEX volumes, fees and revenue; unlocks and treasuries on the API plan.",
        "https://api-docs.defillama.com/llms.txt",
      ],
    ],
  ),

  dune: provider(
    "dune",
    "Dune",
    "https://dune.com",
    "https://docs.dune.com/docs/agents/mcp",
    ["tvl-fees"],
    [
      [
        "mcp",
        "Official, hosted at https://api.dune.com/mcp/v1, streamable HTTP. Sign-in or an API key; calls use Dune credits. 49 tools per its docs; read, write and destructive tools are annotated.",
        "https://docs.dune.com/docs/agents/mcp",
      ],
      ["dataTypes", "SQL over indexed data from 130+ chains, plus creating queries, charts and dashboards.", "https://docs.dune.com/docs/agents/mcp"],
      ["key", "A Dune account (sign-in) or an API key; calls spend Dune credits.", "https://docs.dune.com/docs/agents/mcp"],
    ],
  ),

  etherscan: provider(
    "etherscan",
    "Etherscan",
    "https://etherscan.io",
    "https://docs.etherscan.io/build-with-ai/mcp",
    [],
    [
      [
        "mcp",
        "Official. Keyless at https://mcp-keyless.etherscan.io/mcp (17 tools); with a free key at mcp.etherscan.io (22 tools, 5 of them paid).",
        "https://docs.etherscan.io/build-with-ai/mcp",
      ],
      ["dataTypes", "Balances, transactions, transfers, logs, contract source, gas, token holders, labels, across 50+ chains.", "https://docs.etherscan.io/build-with-ai/mcp"],
      ["key", "None on the keyless MCP endpoint; a free key unlocks the rest.", "https://docs.etherscan.io/build-with-ai/mcp"],
    ],
  ),

  alchemy: provider(
    "alchemy",
    "Alchemy",
    "https://www.alchemy.com",
    "https://www.alchemy.com/docs/alchemy-mcp-server",
    [],
    [
      [
        "mcp",
        "Official, hosted at https://mcp.alchemy.com/mcp, sign-in. 166 tools in one count on its docs page and 168 in another. The old local package stopped working on 30 September 2026.",
        "https://www.alchemy.com/docs/alchemy-mcp-server",
      ],
      ["dataTypes", "JSON-RPC on 100+ chains, token, NFT, transfer and price APIs, transaction simulation.", "https://www.alchemy.com/docs/alchemy-mcp-server"],
    ],
  ),

  tatum: provider(
    "tatum",
    "Tatum",
    "https://tatum.io",
    "https://tatum.io/mcp",
    [],
    [
      [
        "mcp",
        "Official, local: npm @tatumio/blockchain-mcp. A free Tatum key is required. 14 tools, 22 chains.",
        "https://tatum.io/mcp",
      ],
      ["dataTypes", "Wallet portfolios, transaction history, token and NFT metadata, exchange rates, raw RPC calls.", "https://tatum.io/mcp"],
    ],
  ),

  bitquery: provider(
    "bitquery",
    "Bitquery",
    "https://bitquery.io",
    "https://docs.bitquery.io/docs/mcp/mcp-server/",
    [],
    [
      [
        "mcp",
        "Official, hosted at https://mcp.bitquery.io. Sign-in; $19 a month for the trading plan, 7-day trial.",
        "https://docs.bitquery.io/docs/mcp/mcp-server/",
      ],
      ["dataTypes", "DEX trades and prices on 10 chains, transfers and fund tracing on 19, Polymarket, pump.fun launches.", "https://docs.bitquery.io/docs/mcp/mcp-server/"],
    ],
  ),

  nansen: provider(
    "nansen",
    "Nansen",
    "https://www.nansen.ai",
    "https://docs.nansen.ai/mcp/overview",
    [],
    [
      [
        "mcp",
        "Official, hosted at https://mcp.nansen.ai/ra/mcp with a key. 40 tools; premium tools need a paid plan.",
        "https://docs.nansen.ai/mcp/overview",
      ],
      ["dataTypes", "Labelled wallets, smart-money flows and holdings, wallet profit and loss.", "https://docs.nansen.ai/mcp/overview"],
    ],
  ),

  arkham: provider(
    "arkham",
    "Arkham",
    "https://arkm.com",
    "https://arkm.com/llms/guides/mcp-server.md",
    [],
    [
      [
        "mcp",
        "Official, hosted at https://mcp.arkm.com/mcp. Needs a paid API plan or trial. 142 tools.",
        "https://arkm.com/llms/guides/mcp-server.md",
      ],
      ["dataTypes", "Entity and address attribution, balances, flows, transfers, alerts.", "https://arkm.com/llms/guides/mcp-server.md"],
    ],
  ),

  glassnode: provider(
    "glassnode",
    "Glassnode",
    "https://glassnode.com",
    "https://docs.glassnode.com/integrations-and-tools/glassnode-mcp-server",
    [],
    [
      [
        "mcp",
        "Official, hosted at https://mcp.glassnode.com (beta). Without a key, history is limited to 30 days.",
        "https://docs.glassnode.com/integrations-and-tools/glassnode-mcp-server",
      ],
      ["dataTypes", "On-chain and market metrics as time series.", "https://docs.glassnode.com/integrations-and-tools/glassnode-mcp-server"],
    ],
  ),
  cryptopanic: provider(
    "cryptopanic",
    "CryptoPanic",
    "https://cryptopanic.com",
    "https://cryptopanic.com/developers/api/",
    ["news"],
    [
      ["key", "An auth token on every request; no keyless endpoint documented.", "https://cryptopanic.com/developers/api/"],
      [
        "freeTier",
        "None on its current plans page. Its other pages still mention a free plan, so its own docs disagree.",
        "https://cryptopanic.com/developers/api/plans/",
      ],
      ["rateLimit", "5 or 10 requests a second per IP, depending on plan.", "https://cryptopanic.com/developers/api/about"],
      [
        "paidEntry",
        "Growth: $50 a week, 600 requests a week, 1 month of history. Monthly: $199, or $179 billed yearly, 3,000 requests. Enterprise from $899 a month.",
        "https://cryptopanic.com/developers/api/plans/",
      ],
      ["mcp", "No official MCP server; community servers exist.", "https://cryptopanic.com/developers/api/"],
      [
        "dataTypes",
        "Aggregated crypto news and posts with community votes, a PanicScore per post, and an RSS output.",
        "https://cryptopanic.com/developers/api/",
      ],
      ["history", "Growth: 1 month. Enterprise: 1 year.", "https://cryptopanic.com/developers/api/plans/"],
    ],
  ),

  cryptonewsapi: provider(
    "cryptonewsapi",
    "CryptoNews API",
    "https://cryptonews-api.com",
    "https://cryptonews-api.com/documentation",
    ["news"],
    [
      ["key", "A token on every request.", "https://cryptonews-api.com/documentation"],
      [
        "freeTier",
        "None. A one-time 5-day trial of 100 calls; unless cancelled before it ends, the plan is charged to the card on file.",
        "https://cryptonews-api.com/termsandconditions",
      ],
      ["rateLimit", "Monthly caps only; no per-minute limit published.", "https://cryptonews-api.com/pricing"],
      [
        "paidEntry",
        "Basic: $19.99 a month, 20,000 calls, recommended for non-commercial use. Historical data starts at Premium, $29.99.",
        "https://cryptonews-api.com/pricing",
      ],
      ["mcp", "None found on its pages.", "https://cryptonews-api.com/documentation"],
      [
        "dataTypes",
        "Crypto news articles and videos by ticker, with positive, negative or neutral sentiment, trending headlines and events.",
        "https://cryptonews-api.com/documentation",
      ],
      ["history", "Back to December 2020, from the Premium plan.", "https://cryptonews-api.com/faq"],
      ["commercial", "No free plan; it recommends Premium or Business for commercial use.", "https://cryptonews-api.com/faq"],
      ["sources", "30+ in its FAQ, 50 on its homepage.", "https://cryptonews-api.com/faq"],
    ],
  ),

  newsapi: provider(
    "newsapi",
    "NewsAPI.org",
    "https://newsapi.org",
    "https://newsapi.org/docs",
    ["news"],
    [
      ["key", "An API key on every request.", "https://newsapi.org/docs/authentication"],
      [
        "freeTier",
        "Developer: 100 requests a day, articles delayed 24 hours, development and testing only.",
        "https://newsapi.org/pricing",
      ],
      ["paidEntry", "Business: $449 a month, 250,000 requests.", "https://newsapi.org/pricing"],
      ["mcp", "None found on its pages.", "https://newsapi.org/docs"],
      [
        "dataTypes",
        "General news search across 150,000+ sources; crypto by keyword, content truncated to 200 characters, no sentiment.",
        "https://newsapi.org/docs/endpoints/everything",
      ],
      ["commercial", "No: the free plan is for development and testing only.", "https://newsapi.org/terms"],
    ],
  ),

  messari: provider(
    "messari",
    "Messari (Blockworks)",
    "https://messari.io",
    "https://docs.blockworks.com",
    ["news", "market-coins", "exchanges"],
    [
      [
        "key",
        "A Blockworks API key on every request, except datasets the catalog marks public. Messari's legacy docs also offer pay-per-request in USDC.",
        "https://docs.blockworks.com/getting-started/authentication.md",
      ],
      [
        "freeTier",
        "Paid is the default tier: a free key reaches only datasets marked public or unpaid. Free accounts get $100 of API and MCP credits, expiring after 30 days.",
        "https://docs.blockworks.com/getting-started/authentication.md",
      ],
      [
        "rateLimit",
        "No key or free: 200 requests a minute. Lite, Pro and Enterprise: 600.",
        "https://docs.blockworks.com/getting-started/authentication.md",
      ],
      [
        "paidEntry",
        "Blockworks Pro: $375 a month billed yearly ($4,500), with the Assets API endpoints. Full API, MCP and news: contact sales.",
        "https://app.blockworks.com/pricing",
      ],
      [
        "mcp",
        "Official: Blockworks runs mcp.blockworks.com (12 tools, sign-in); Messari's mcp.messari.io needs Enterprise and the AI Toolkit (4 tools).",
        "https://docs.blockworks.com/mcp/overview",
      ],
      [
        "dataTypes",
        "Asset and market metrics, a news feed with per-asset sentiment, monitoring, fundraising, token unlocks, research.",
        "https://docs.blockworks.com/llms.txt",
      ],
      [
        "commercial",
        "Use in products, models and agents is listed only on the custom data plan.",
        "https://app.blockworks.com/pricing",
      ],
    ],
  ),

  santiment: provider(
    "santiment",
    "Santiment",
    "https://santiment.net",
    "https://academy.santiment.net/sanapi/accessing-the-api/",
    ["developer-activity"],
    [
      [
        "key",
        "Optional: its documented example sends no key and is treated as the free plan.",
        "https://academy.santiment.net/sanapi/accessing-the-api/",
      ],
      [
        "freeTier",
        "1,000 calls a month. Restricted metrics: nothing older than 1 year and nothing from the last 30 days.",
        "https://academy.santiment.net/products-and-plans/sanapi-plans/",
      ],
      ["rateLimit", "100 a minute, 500 an hour, 1,000 a month.", "https://academy.santiment.net/sanapi/rate-limits/"],
      ["paidEntry", "Sanbase Pro: $49 a month, 5,000 API calls.", "https://santiment.net/pricing/"],
      [
        "mcp",
        "Official, hosted at https://api.santiment.net/mcp; a free account works (500 calls a day). 7 tools.",
        "https://academy.santiment.net/mcp-connector/",
      ],
      [
        "dataTypes",
        "Social volume and sentiment, developer activity, on-chain and market metrics, trending words and stories.",
        "https://academy.santiment.net/mcp-connector/",
      ],
      ["history", "Free metrics: full history. Restricted metrics: the 1-year window above.", "https://academy.santiment.net/sanapi/historical-and-realtime-data-restrictions/"],
      ["commercial", "Its terms limit data to your own private use; resale needs a corporate subscription.", "https://santiment.net/terms/"],
    ],
  ),

  lunarcrush: provider(
    "lunarcrush",
    "LunarCrush",
    "https://lunarcrush.com",
    "https://lunarcrush.com/en/developers/api/mcp",
    [],
    [
      ["key", "A key on every call.", "https://lunarcrush.com/en/developers/api/mcp"],
      ["freeTier", "None; trials on Enterprise only.", "https://lunarcrush.com/pricing"],
      ["rateLimit", "Light: 10 a minute, 2,000 a day, shared across API and MCP.", "https://lunarcrush.com/pricing"],
      ["paidEntry", "Light: $90 a month, or $5 a day.", "https://lunarcrush.com/pricing"],
      ["mcp", "Official, hosted at https://lunarcrush.ai/mcp with a key.", "https://lunarcrush.com/en/developers/mcp"],
      [
        "dataTypes",
        "Social posts, news, creators and topics, each post with a sentiment from 1 to 5.",
        "https://lunarcrush.com/pricing",
      ],
      ["history", "Social data since 2020 on every paid plan.", "https://lunarcrush.com/pricing"],
    ],
  ),

  alternativeme: provider(
    "alternativeme",
    "Alternative.me",
    "https://alternative.me",
    "https://alternative.me/crypto/api/",
    ["fear-greed"],
    [
      ["key", "None.", "https://alternative.me/crypto/api/"],
      ["freeTier", "Free, with attribution next to the data.", "https://alternative.me/crypto/api/"],
      ["rateLimit", "60 requests a minute.", "https://alternative.me/crypto/api/"],
      ["paidEntry", "None.", "https://alternative.me/crypto/api/"],
      ["mcp", "None found on its pages.", "https://alternative.me/crypto/api/"],
      ["dataTypes", "The daily Bitcoin Fear & Greed Index, 0 to 100, with history.", "https://alternative.me/crypto/fear-and-greed-index/"],
      ["commercial", "Allowed, with attribution next to the data.", "https://alternative.me/crypto/fear-and-greed-index/"],
    ],
  ),
};
