import type { ComparePage, McpTool, RequestRow } from "./types";

/**
 * P2 · Crypto MCP servers. Researched and run on 8 December 2026: each
 * server's own docs, the official MCP Registry, and live `tools/list` and
 * `tools/call` against the two keyless servers we compare call for call.
 */

const ON = "2026-12-08";
const ALPHADAY_MCP_URL = "https://api.alphaday.com/mcp";
const COINGECKO_MCP_URL = "https://mcp.api.coingecko.com/mcp";

const PRICE_QUESTION = "What are Bitcoin's and Ethereum's prices in USD right now?";

const ALPHADAY_PRICES: RequestRow = {
  provider: "alphaday",
  status: "mcp-ran",
  label: "Alphaday: one typed call",
  server: ALPHADAY_MCP_URL,
  question: PRICE_QUESTION,
  toolCalls: [
    {
      tool: "get_market_coins",
      arguments: '{ "limit": 2 }',
      resultExcerpt:
        '{ "name": "Bitcoin", "price": 47643.57, "price_percent_change_24h": 2.38, "price_percent_change_7d": -19.02, "ath": 126192.66 },\n{ "name": "Ethereum", "price": 1448.64, "price_percent_change_24h": -0.08, "price_percent_change_7d": -11.68 }',
    },
  ],
  answerExcerpt: "Bitcoin $47,643.57 (+2.4% on the day, −19.0% on the week). Ethereum $1,448.64.",
  ranOn: ON,
};

const COINGECKO_PRICES: RequestRow = {
  provider: "coingecko",
  status: "mcp-ran",
  label: "CoinGecko: the agent writes code",
  server: COINGECKO_MCP_URL,
  question: PRICE_QUESTION,
  toolCalls: [
    {
      tool: "execute",
      arguments:
        "async function run(client) {\n  return await client.simple.price.get({ vs_currencies: 'usd', ids: 'bitcoin,ethereum' });\n}",
      resultExcerpt: '{ "bitcoin": { "usd": 47585 }, "ethereum": { "usd": 1447.21 } }',
    },
  ],
  answerExcerpt: "Bitcoin $47,585. Ethereum $1,447.21. Data provided by CoinGecko.",
  ranOn: ON,
};

const COINGECKO_TOOLS: McpTool[] = [
  {
    provider: "coingecko",
    name: "execute",
    returns: "Whatever a TypeScript function written by the agent returns, run against CoinGecko's SDK in a sandbox.",
    readOnlyHint: true,
    destructiveHint: null,
    source: "tools/list",
    checkedOn: ON,
  },
  {
    provider: "coingecko",
    name: "search_docs",
    returns: "SDK documentation matching a query, so the agent can find the method to call.",
    readOnlyHint: true,
    destructiveHint: null,
    source: "tools/list",
    checkedOn: ON,
  },
];

const alphadayTool = (name: string, returns: string): McpTool => ({
  provider: "alphaday",
  name,
  returns,
  readOnlyHint: true,
  destructiveHint: null,
  source: "tools/list",
  checkedOn: ON,
});

const ALPHADAY_MARKET_TOOLS: McpTool[] = [
  alphadayTool("get_market_coins", "Price, market cap, volume, 24h/7d/30d change and all-time high/low, by rank."),
  alphadayTool("get_market_coins_history", "Price history for one coin."),
  alphadayTool("get_market_trending", "Coins trending now."),
  alphadayTool("get_fear_greed_index", "Fear & greed for Bitcoin (Alternative.me's index) and Ethereum (ethereumfear.com's)."),
  alphadayTool("get_news", "News from 49 outlets, each article with a sentiment score."),
  alphadayTool("get_security_exploits", "Exploits and hacks, each with a written incident record."),
];

const CLAUDE_CODE = (pairs: Array<[string, string]>): string =>
  pairs.map(([name, url]) => `claude mcp add --transport http ${name} ${url}`).join("\n");


export const MCP_PAGES: ComparePage[] = [
  {
    slot: "P2-1",
    slug: "",
    pillar: "mcp",
    wave: 1,
    title: "Crypto and web3 MCP servers, compared",
    metaTitle: "Web3 and crypto MCP servers compared",
    description:
      "Eight crypto MCP servers checked side by side: which need a key, how their tools are shaped, what data sits behind them, and one live call to two of them.",
    targetQuery: "web3 mcp server",
    evidence: [
      { source: "planner", query: "web3 mcp server", range: "10–100", on: "2026-12-07" },
      { source: "planner", query: "crypto mcp", range: "100–1K", on: "2026-12-07" },
      {
        source: "serp",
        test: "A",
        query: "web3 mcp server",
        top10: [
          "glama.ai/mcp/servers",
          "mcpmarket.com/businesses/web3",
          "github.com/demcp/awesome-web3-mcp-servers",
          "medium.com",
          "notablecap.com/blog",
          "augmentcode.com/mcp",
          "github.com/strangelove-ventures/web3-mcp",
          "mcpmarket.com/server",
        ],
        verdict: "Lists and directories rank, so a comparison page owns it. `crypto mcp` stays with /mcp (5 lists, 4 products).",
        on: ON,
      },
    ],
    parent: "/compare",
    ownerLink: { href: "/mcp", label: "How to connect the Alphaday MCP server" },
    related: ["/compare/mcp/coingecko-mcp-server", "/compare/mcp/blockchain-mcp-servers", "/compare/best"],
    providers: ["alphaday", "coingecko", "coinmarketcap", "coinpaprika", "coindesk", "defillama", "dune", "etherscan"],
    verdict: {
      them:
        "Pick CoinGecko, CoinMarketCap or CoinPaprika when your agent needs prices and market depth, CoinDesk Data for derivatives, and Dune or Etherscan when it needs raw chain data.",
      us: "Pick Alphaday when your agent needs the context around a market: news with sentiment, DAO votes, exploits, podcasts, DeFi yields. No key, and every one of its 61 tools is a typed, read-only call.",
    },
    lead:
      "Most crypto data companies now run an MCP server, and they are not interchangeable. Three things decide whether your agent can use one today: whether it needs a key, how its tools are shaped, and what data sits behind them. We checked eight servers against their own docs on 8 December 2026, and called two of them live with the same question.",
    sections: [
      {
        heading: "Keyless, free key, or paid plan",
        paragraphs: [
          "Four of the eight answer with no key at all. Alphaday's server is keyless with nothing held back. CoinGecko runs a keyless public server alongside its keyed one, with a shared rate limit. CoinPaprika's hosted server needs no key and no account. Etherscan runs a separate keyless endpoint with 17 of its 22 tools.",
          "CoinMarketCap needs a key, but a free account's key works, and it also sells calls one at a time for 0.01 USDC each. Dune asks you to sign in and spends Dune credits per call. CoinDesk Data needs a paid subscription since it retired its free tier in May 2026. DefiLlama's server needs its API plan, which costs $300 a month; its $49 Pro plan does not include API access.",
          "For an agent you are still prototyping, that ordering matters more than any feature list: the keyless servers can be wired in and tested in a minute, the rest need an account first.",
        ],
      },
      {
        heading: "Typed tools or code mode",
        paragraphs: [
          "There are two designs. Most servers expose one tool per question, each with its own argument schema: Alphaday has 61, CoinDesk Data 44, CoinPaprika 27, CoinMarketCap 12. The model picks a tool, fills in arguments, and gets a structured answer back.",
          "CoinGecko's official server works differently. It exposes two tools, `search_docs` and `execute`. The agent searches CoinGecko's SDK documentation, writes a TypeScript function, and `execute` runs it in a sandbox that can reach nothing but CoinGecko's SDK. That is flexible: any endpoint is one function away. It also means more turns, more tokens, and a model that has to write correct code before it gets an answer. Dune sits further along the same line: its tools create and run SQL queries over indexed chain data.",
          "Annotations are the other half of tool shape. MCP clients read `readOnlyHint` and `destructiveHint` to decide when to ask you before running a tool. All 61 of Alphaday's tools are marked read-only, and so are both of CoinGecko's. Dune's docs say its tools are annotated as read, write or destructive. The other servers' docs don't say.",
        ],
      },
      {
        heading: "What sits behind each one",
        paragraphs: [
          "CoinGecko, CoinMarketCap and CoinPaprika are market data first: prices, market cap, OHLC, exchanges, and in CoinGecko's case DEX pools through GeckoTerminal. CoinDesk Data adds futures and options. DefiLlama is DeFi: TVL, fees, yields, stablecoins, and on its API plan token unlocks and treasuries. Dune and Etherscan read the chain itself.",
          "Alphaday is the layer none of them cover: news from 49 outlets with a sentiment score on every article, 133 project blogs, 118 podcast feeds, 121 YouTube channels, live Snapshot proposals across 51 DAOs and 59 governance forums, a security exploits feed with a written record for each incident, events, and DeFi fees, yields and stablecoins. It also carries prices for 911 ranked coins, with 24-hour, 7-day and 30-day change already computed.",
        ],
      },
      {
        heading: "The same question, asked of two servers",
        paragraphs: [
          "We asked both keyless servers what Bitcoin and Ethereum cost in US dollars. Alphaday answered in one call to `get_market_coins` with a limit of two, and returned price, market cap, volume, the three precomputed changes and the all-time high. CoinGecko needed a four-line TypeScript function passed to `execute`, and returned the two prices. Both were right to within $60 on Bitcoin.",
          "The difference is the path, not the answer. A typed call is one step the model rarely gets wrong. Code mode is a step the model has to write, which pays off when the question is unusual and costs you when it is routine.",
        ],
      },
      {
        heading: "Where to find them",
        paragraphs: [
          "The official MCP Registry lists CoinMarketCap, Dune and Etherscan under their own names. CoinGecko and DefiLlama run official servers that are not in it; searching the registry for them returns community wrappers instead. If your agent discovers servers through the registry, check that the one it finds is the company's own.",
        ],
      },
    ],
    whereTheyWin: [
      "CoinGecko and CoinMarketCap cover far more coins, exchanges and DEX pools than Alphaday's 911-coin market feed.",
      "CoinDesk Data has futures and options data. Alphaday has no derivatives.",
      "Dune runs any SQL you write over indexed data from 130+ chains. Alphaday doesn't expose raw chain data.",
      "Etherscan's keyless server reads balances, transactions and contract source straight from the chain.",
    ],
    rows: ["key", "mcp", "dataTypes"],
    facts: [],
    requests: [ALPHADAY_PRICES, COINGECKO_PRICES],
    terms: [
      {
        provider: "coingecko",
        republishing: "attribution",
        note: "Data shown with attribution to CoinGecko, as its API terms require.",
        termsUrl: "https://www.coingecko.com/en/api_terms",
        checkedOn: ON,
      },
    ],
    together: {
      intro:
        "Most agents end up with more than one server. This adds Alphaday and CoinGecko's keyless server to Claude Code; the setup for other clients is on each client's page under /mcp.",
      config: CLAUDE_CODE([
        ["alphaday", ALPHADAY_MCP_URL],
        ["coingecko", COINGECKO_MCP_URL],
      ]),
    },
    published: ON,
  },

  {
    slot: "P2-3",
    slug: "blockchain-mcp-servers",
    pillar: "mcp",
    wave: 1,
    title: "Blockchain MCP servers, compared",
    description:
      "Seven blockchain MCP servers that read the chain, from Etherscan's keyless endpoint to Arkham's 142 tools, and where a context layer fits beside them.",
    targetQuery: "blockchain mcp server",
    evidence: [
      { source: "planner", query: "blockchain mcp server", range: "10–100", on: "2026-12-07" },
      {
        source: "serp",
        test: "A",
        query: "blockchain mcp server",
        top10: [
          "tatum.io/mcp",
          "github.com/tatumio/blockchain-mcp",
          "mcp.so/servers",
          "chainstack.com/learn/compare",
          "mcpmarket.com/server",
          "glama.ai/mcp/categories/cryptocurrency",
          "mcpserverfinder.com/categories",
          "turnkey.com/blog",
        ],
        verdict: "Lists rank; shares no top-10 URL with `web3 mcp server`, so it is its own page.",
        on: ON,
      },
    ],
    parent: "/compare/mcp",
    ownerLink: { href: "/mcp", label: "How to connect the Alphaday MCP server" },
    related: ["/compare/mcp", "/compare/mcp/coingecko-mcp-server"],
    providers: ["alphaday", "etherscan", "alchemy", "tatum", "bitquery", "nansen", "arkham", "dune"],
    verdict: {
      them:
        "Pick Etherscan, Alchemy or Tatum to read on-chain state, Nansen or Arkham for labelled wallets and flows, and Bitquery or Dune for trades and custom queries.",
      us: "Add Alphaday when your agent has to explain what it finds on-chain: the news, governance votes and exploit records around a protocol or an address. It reads no chain state itself, needs no key, and every tool is read-only.",
    },
    lead:
      "A blockchain MCP server lets an agent read the chain: balances, transactions, contract code, transfers, raw RPC. We found seven companies running one and checked each against its own docs on 8 December 2026. Alphaday is in the table for a different reason. It is not a chain reader; it is the context an agent needs next to one.",
    sections: [
      {
        heading: "Reading the chain versus reading about it",
        paragraphs: [
          "Etherscan, Alchemy and Tatum answer questions about state: what an address holds, what a transaction did, what a contract's source says. Bitquery adds DEX trades and fund tracing. Nansen and Arkham add labels, so an address becomes an exchange, a fund or a known exploiter. Dune lets an agent write SQL over indexed data from more than 130 chains.",
          "None of them tells an agent why something happened. A large outflow from a protocol's contract reads the same on-chain whether it is a treasury move or an exploit in progress. That question is answered off-chain: in the incident write-ups, the governance forum, the news. That is the gap Alphaday fills, with 61 read-only tools over 491,000 news articles, live Snapshot proposals from 51 DAOs, 59 governance forums and a security exploits feed with a written record for each incident.",
        ],
      },
      {
        heading: "What it costs to connect",
        paragraphs: [
          "Etherscan is the only chain reader here with a keyless endpoint: 17 tools with no key, 22 with a free one, five of them paid. Tatum needs a free key and runs locally as an npm package, so there is no hosted URL to point a remote client at. Alchemy has you sign in. Dune signs you in and spends credits per call.",
          "The rest charge. Bitquery's trading plan is $19 a month after a seven-day trial. Nansen takes a key, and its premium tools need a paid plan. Arkham needs a paid API plan or a trial. Alphaday needs nothing: no key, no account, no plan.",
        ],
      },
      {
        heading: "Hosted, local and annotated",
        paragraphs: [
          "Six of the seven chain readers are hosted, as is Alphaday, so any MCP client that speaks streamable HTTP can point at a URL. Tatum is the exception: it runs on your machine as an npm package, which suits a desktop agent and rules out a server-side one that can't spawn processes.",
          "Annotations tell an MCP client which tools only read and which can change something, so it knows when to ask you first. Dune's docs say its tools are annotated as read, write or destructive, which matters for a server that can create queries and dashboards in your account. Alphaday marks all 61 of its tools read-only. The other servers' docs don't say either way, so check what your client shows before you let an agent run unattended.",
        ],
      },
      {
        heading: "Toolsets from 14 to 168",
        paragraphs: [
          "Tool counts range widely. Alchemy's docs give 166 in one place and 168 in another. Arkham lists 142, Dune 49, Nansen 40, Etherscan 22 and Tatum 14. Alphaday has 61.",
          "More tools is not free. Every tool's name, description and argument schema is read into the model's context before the first call, so a very large server costs tokens on every turn and gives the model more ways to pick the wrong tool. If your agent only needs balances and transfers, the smallest server that answers them is usually the best one.",
        ],
      },
      {
        heading: "An agent that uses two",
        paragraphs: [
          "A common pattern for a security or research agent: watch a protocol's contracts through Etherscan, and when something moves, ask Alphaday what is being said. `get_security_exploits` returns incident records with the protocol, chain and a written description; `get_news` filtered by project returns the coverage; `get_forum` and `get_dao` show whether the move was voted on. The chain shows what happened; the context says whether it was supposed to.",
        ],
      },
    ],
    whereTheyWin: [
      "Every other server here reads chain state. Alphaday reads none: no balances, no transactions, no contract calls.",
      "Nansen and Arkham label wallets and entities, which Alphaday doesn't do.",
      "Alchemy can simulate a transaction before it is sent; Alphaday has nothing like it.",
      "Dune answers any question you can write in SQL over indexed chain data.",
    ],
    rows: ["mcp", "dataTypes"],
    facts: [],
    requests: [],
    terms: [],
    together: {
      intro:
        "Etherscan's keyless endpoint and Alphaday together give an agent the chain and the context with no key at all. In Claude Code:",
      config: CLAUDE_CODE([
        ["alphaday", ALPHADAY_MCP_URL],
        ["etherscan", "https://mcp-keyless.etherscan.io/mcp"],
      ]),
    },
    published: ON,
  },

  {
    slot: "P2-4",
    slug: "coingecko-mcp-server",
    pillar: "mcp",
    wave: 1,
    title: "CoinGecko MCP server vs Alphaday",
    description:
      "CoinGecko's MCP server is two tools and a code sandbox; Alphaday's is 61 typed tools. Both keyless. The same price question, asked of each, live.",
    targetQuery: "coingecko mcp server",
    evidence: [
      { source: "planner", query: "coingecko mcp server", range: "10–100", on: "2026-12-07" },
      {
        source: "serp",
        test: "C",
        query: "coingecko mcp server",
        top10: [
          "docs.coingecko.com/ai-integration/mcp-server",
          "mcp.api.coingecko.com",
          "mcpservers.org/servers",
          "github.com/smart-mcp-proxy",
          "aiagentstore.ai",
          "npmjs.com/package/@coingecko/coingecko-mcp",
          "mcpserverfinder.com/categories",
        ],
        verdict: "Four third-party results in the top 10.",
        on: ON,
      },
    ],
    parent: "/compare/mcp",
    ownerLink: { href: "/mcp/claude", label: "Connect Alphaday to Claude" },
    related: ["/compare/coingecko", "/compare/mcp", "/compare/best/free-crypto-api-no-key"],
    providers: ["alphaday", "coingecko"],
    verdict: {
      them:
        "Pick CoinGecko's server when your agent needs CoinGecko's depth: every coin, exchange, NFT collection and DEX pool it tracks, reachable through one code tool.",
      us: "Pick Alphaday when your agent needs prices plus what is being said about them: news with sentiment, governance, exploits, podcasts. 61 typed tools, no code to write, no key.",
    },
    lead:
      "CoinGecko's official MCP server is two tools and a code sandbox. Alphaday's is 61 typed tools. Both run hosted with no key, and both are marked read-only. We called each one live on 8 December 2026 with the same question. Which one your agent wants depends on whether it needs CoinGecko's breadth of market data, or the context around the market that CoinGecko doesn't carry.",
    sections: [
      {
        heading: "How CoinGecko's server works",
        paragraphs: [
          "CoinGecko calls it code mode. The server exposes `search_docs`, which finds methods in CoinGecko's TypeScript SDK, and `execute`, which runs a function the agent writes against that SDK. The function runs in a container that can reach nothing but the SDK client, and variables don't persist between calls, so every answer is one self-contained function.",
          "There are three ways to connect. The keyless hosted server at mcp.api.coingecko.com shares its rate limit across everyone using it. A keyed hosted server takes a Demo or paid key. A local npm package, @coingecko/coingecko-mcp, also needs a key. The official server is not in the official MCP Registry; the registry returns community wrappers for CoinGecko instead.",
        ],
      },
      {
        heading: "How Alphaday's server works",
        paragraphs: [
          "Alphaday exposes one tool per question, 61 in all, each with its own argument schema and each marked read-only. For markets, `get_market_coins` returns price, market cap, volume and 24-hour, 7-day and 30-day change for 911 ranked coins, `get_market_coins_history` returns a coin's price history, and `get_fear_greed_index` re-serves Alternative.me's fear & greed index for Bitcoin and ethereumfear.com's for Ethereum.",
          "The other 58 tools are the reason to add it: news from 49 outlets with a sentiment score per article, DAO proposals and governance forums, a security exploits feed, podcasts, YouTube, project blogs, events, DeFi yields, fees and stablecoins. The server is at api.alphaday.com/mcp, streamable HTTP, with no key and no account.",
        ],
      },
      {
        heading: "The same question, asked of both",
        paragraphs: [
          "We asked both servers for Bitcoin's and Ethereum's prices in US dollars. Alphaday answered with one call to `get_market_coins`, and the result already carried market cap, volume, the three changes and the all-time high. CoinGecko's answer took a four-line TypeScript function passed to `execute`, and returned the two prices.",
          "The prices agreed to within $60 on Bitcoin and $1.50 on Ethereum, which is two feeds sampled minutes apart. The real difference is the step in between. A typed call is one decision a model rarely gets wrong. Code mode asks the model to find the right SDK method and write it correctly, which earns its keep on an unusual question and costs turns and tokens on a routine one.",
        ],
      },
      {
        heading: "Tokens, turns and when to run both",
        paragraphs: [
          "Tool count cuts both ways. CoinGecko's two tools cost almost nothing in context, but every question costs at least one extra turn while the model looks up a method and writes code, and a wrong guess at a method name costs another. Alphaday's 61 tools cost more context up front and usually answer in one call. For an agent that asks routine market and news questions all day, one call per answer is the cheaper side of that trade; for an agent that asks a different, unusual market question every time, code mode's reach can be worth the turns.",
          "Nothing stops you running both. The servers' tool names don't collide, so an agent can ask CoinGecko for a pool's history and Alphaday for what is being said about the token in the same conversation.",
        ],
      },
      {
        heading: "Limits and licence",
        paragraphs: [
          "CoinGecko's keyless access runs at about five calls a minute from a pool shared by everyone using it, and CoinGecko says it isn't meant for production. The free Demo plan gives 10,000 call credits a month at 100 calls a minute and requires attribution. A commercial licence starts on the Basic plan, at $35 a month billed monthly or $29 billed yearly.",
          "Alphaday has one plan and it is free. It publishes no rate limit; use is fair-use, and a throttled call gets HTTP 429 with a Retry-After header saying how many seconds to wait.",
        ],
      },
    ],
    whereTheyWin: [
      "CoinGecko tracks far more coins than Alphaday's 911, plus exchanges, derivatives, NFTs, treasuries and DEX pools.",
      "Code mode can reach any CoinGecko endpoint, including ones no typed tool anticipates.",
      "CoinGecko's paid plans give years of price history and a commercial licence on terms you can read before you sign.",
    ],
    rows: ["key", "rateLimit", "mcp", "dataTypes", "history", "commercial"],
    facts: [],
    requests: [ALPHADAY_PRICES, COINGECKO_PRICES],
    mcpTools: [...COINGECKO_TOOLS, ...ALPHADAY_MARKET_TOOLS],
    terms: [
      {
        provider: "coingecko",
        republishing: "attribution",
        note: "Data shown with attribution to CoinGecko, as its API terms require.",
        termsUrl: "https://www.coingecko.com/en/api_terms",
        checkedOn: ON,
      },
    ],
    together: {
      intro:
        "The two servers don't overlap much, so many agents run both: CoinGecko for market depth, Alphaday for everything around it. In Claude Code:",
      config: CLAUDE_CODE([
        ["alphaday", ALPHADAY_MCP_URL],
        ["coingecko", COINGECKO_MCP_URL],
      ]),
    },
    published: ON,
  },
];

