import type { ComparePage, RequestRow } from "./types";

/**
 * P1 · News and research providers. Facts read on each provider's own pricing,
 * docs and terms pages on 8 December 2026; requests run that day.
 */

const ON = "2026-12-08";

const OURS_NEWS: RequestRow = {
  provider: "alphaday",
  status: "ran",
  label: "Alphaday news: no key",
  curl: "curl https://api.alphaday.com/items/news/?limit=2",
  response:
    '{\n  "total": 491700,\n  "results": [\n    { "title": "…", "source": { "name": "Incrypted", "slug": "incrypted_news" },\n      "published_at": "2026-12-08T14:08:00Z", "sentiment": -2, "sentiment_score": "-0.78" },\n    ...\n  ]\n}',
  ranOn: ON,
};

const OURS_KEYWORDS: RequestRow = {
  provider: "alphaday",
  status: "ran",
  label: "Alphaday trending keywords: no key",
  curl: "curl https://api.alphaday.com/keywords/trending/?limit=3",
  response:
    '{\n  "results": [\n    { "keyword": { "name": "SEC" }, "sentiment_score": "0.31", "trendiness": "…" },\n    { "keyword": { "name": "fed" }, "sentiment_score": "-0.15" },\n    { "keyword": { "name": "Near" }, "sentiment_score": "0.10" }\n  ]\n}',
  ranOn: ON,
};

const OURS_DEV: RequestRow = {
  provider: "alphaday",
  status: "ran",
  label: "Alphaday developer activity: no key",
  curl: "curl https://api.alphaday.com/coins/developer-activity/?limit=1",
  response:
    '{\n  "total": 10363,\n  "results": [\n    { "repo_name": "hypersign-protocol/hid-node", "commits_last_4_weeks": 0,\n      "contributors_count": 4, "open_issues": 6, "stars": 219, "forks": 25, "date": "2026-12-08" }\n  ]\n}',
  ranOn: ON,
};

export const NEWS_ALTERNATIVES: ComparePage[] = [
  {
    slot: "P1-3",
    slug: "cryptopanic",
    pillar: "alternative",
    wave: 1,
    title: "CryptoPanic API: no free plan listed any more, and the free alternatives",
    metaTitle: "CryptoPanic API free plan: what changed, and free alternatives",
    description:
      "CryptoPanic's API plans page now starts at $50 a week. What its pages say about a free plan, and the free crypto news APIs that need no key.",
    targetQuery: "cryptopanic api free",
    evidence: [
      { source: "planner", query: "cryptopanic api free", range: "10–100", on: "2026-12-07" },
      { source: "planner", query: "cryptopanic api", range: "100–1K", on: "2026-12-07" },
      {
        source: "serp",
        test: "C",
        query: "cryptopanic api free",
        top10: [
          "cryptopanic.com/developers/api/about",
          "cryptopanic.com/developers/api/plans",
          "cryptopanic.com/developers/api",
          "cryptopanic.com/guides",
          "anygen.io",
          "github.com/nirholas",
          "dlthub.com/context/source/cryptopanic",
        ],
        verdict: "Three third-party results.",
        on: ON,
      },
    ],
    parent: "/compare",
    ownerLink: { href: "/api/data/news", label: "Alphaday's crypto news API" },
    related: ["/compare/cryptonews-api", "/compare/best/crypto-sentiment-apis", "/compare/coindesk"],
    providers: ["cryptopanic", "alphaday", "cryptonewsapi", "newsapi"],
    verdict: {
      them:
        "Pick CryptoPanic if you want its community votes and PanicScore on each headline, and can pay from $50 a week; nothing else has the votes.",
      us: "Pick Alphaday if you came for a free crypto news feed: 49 outlets, a sentiment score on every article, no key, and an MCP server for agents.",
    },
    lead:
      "CryptoPanic's API plans page no longer lists a free plan. The cheapest plan it shows is Growth, at $50 a week. Some of CryptoPanic's other pages still mention a free plan, so its own docs disagree, and none of them gives a date for the change. Here is what the pages say, checked on 8 December 2026, and the crypto news APIs you can still call for free.",
    sections: [
      {
        heading: "What the plans page says now",
        paragraphs: [
          "Under a header announcing new API plans, CryptoPanic lists three: Growth billed weekly at $50, with 600 requests a week, 10 requests a second, real-time news and one month of history; Growth billed monthly at $199, or $179 a month billed yearly, with 3,000 requests a month; and Enterprise, with a year of history and PanicScore variants over one hour and 24 hours.",
          "The rest of the site hasn't caught up. The same plans page says real-time news is available on every plan except Free. The API reference still lists a developer plan in its request format, and its about page gives the weekly plan as 600 requests a month, not a week. An undated guide describes free and paid JSON plans. If you hold an old free token, test it before you build on it; the plans page is the one that shows prices, and it shows no free row.",
        ],
      },
      {
        heading: "What CryptoPanic is good at",
        paragraphs: [
          "CryptoPanic is an aggregator with a community. Each post carries votes from its readers, positive, negative, important, liked, disliked and a few more, and a PanicScore from 0 to 100. You can filter to bullish or bearish posts, follow a portfolio of coins, and take the feed as RSS. Nothing else in this comparison has the human votes, and for a trading tool that wants to know what readers reacted to, that is the reason to pay for it.",
        ],
      },
      {
        heading: "The free alternatives",
        paragraphs: [
          "Alphaday's news API needs no key, no account and no plan. It returns articles from 49 crypto outlets, deduplicated and tagged by project, with a sentiment value from −2 to 2 and a decimal score on most articles, and an archive of more than 491,000 of them. The same API carries 133 project blogs, 118 podcast feeds, 121 YouTube channels, DAO proposals, governance forums and a security exploits feed, and `/keywords/trending/` ranks what the coverage is about right now, each keyword with its own sentiment score.",
          "NewsAPI.org has a free Developer plan, but it is for development and testing only, delays articles by 24 hours, allows 100 requests a day, and finds crypto only by keyword across general news. CryptoNews API has no free plan: a five-day trial of 100 calls that turns into a paid plan unless you cancel, then $19.99 a month.",
        ],
      },
      {
        heading: "Votes versus scores",
        paragraphs: [
          "The two kinds of sentiment answer different questions. CryptoPanic's votes say how readers reacted to a headline. Alphaday's score is attached to the article itself, so an article can carry one the moment it is ingested, whether anyone voted or not. A bot that reacts to breaking news can't wait for votes to accumulate; a dashboard of what the crowd found important can't get that from a score. Pick by the question you are asking.",
        ],
      },
      {
        heading: "Moving a CryptoPanic integration",
        paragraphs: [
          "Most of a CryptoPanic integration maps across. Its `currencies=BTC` filter becomes `?tags=bitcoin`, which matches the project's keywords rather than a ticker. Its bullish and bearish filters become a check on the sign of each article's `sentiment`: Alphaday returns the number, not a label, so you choose the threshold. Its votes have no equivalent, and neither does PanicScore; if your product shows either, keep CryptoPanic for that part.",
        ],
      },
      {
        heading: "Over MCP",
        paragraphs: [
          "CryptoPanic has no official MCP server. Community servers wrap its API, and they still need a CryptoPanic token, so they inherit its plans. Alphaday's MCP server is keyless: `get_news`, `get_trending_news` and `get_news_summary` give an agent the feed, what is trending in it, and an AI-written briefing over the whole corpus, optionally focused on one project.",
        ],
      },
      {
        heading: "Licence",
        paragraphs: [
          "CryptoPanic offers a public mode for apps that show its feed to their users, and asks for approval before you use its name or branding. Alphaday has one plan, and it is free.",
        ],
      },
    ],
    whereTheyWin: [
      "CryptoPanic's community votes and PanicScore exist nowhere else here.",
      "CryptoPanic outputs RSS; Alphaday doesn't.",
      "CryptoPanic follows a portfolio of coins in one call.",
    ],
    rows: ["key", "freeTier", "paidEntry", "rateLimit", "mcp", "dataTypes", "history"],
    facts: [],
    requests: [
      {
        provider: "cryptopanic",
        status: "needs-paid-key",
        label:
          "Not run. Every request needs an auth token, and the plans page lists no free plan to get one from.",
        docsUrl: "https://cryptopanic.com/developers/api/",
        checkedOn: ON,
      },
      OURS_NEWS,
      OURS_KEYWORDS,
    ],
    terms: [],
    published: ON,
  },

  {
    slot: "P1-5",
    slug: "messari",
    pillar: "alternative",
    wave: 1,
    title: "Messari API pricing, now on Blockworks, and the free alternatives",
    metaTitle: "Messari API pricing (now Blockworks): plans and free alternatives",
    description:
      "Messari's pricing now redirects to Blockworks. What a free key reaches, what Pro costs, pay-per-request news, and free alternatives for news and market data.",
    targetQuery: "messari api pricing",
    evidence: [
      { source: "planner", query: "messari api pricing", range: "10–100", on: "2026-12-07" },
      { source: "planner", query: "messari api", range: "100–1K", on: "2026-12-07" },
      {
        source: "serp",
        test: "C",
        query: "messari api pricing",
        top10: [
          "app.blockworks.com/pricing",
          "docs.messari.io/introduction",
          "spark.money/tools/crypto-api-pricing",
          "docs.messari.io/api-reference/permissions",
          "publicapi.dev/messari-api",
          "medium.com",
          "vendr.com/marketplace/messari",
          "faun.dev/toolbox",
        ],
        verdict: "Six third-party results; Blockworks' pricing page ranks first.",
        on: ON,
      },
    ],
    parent: "/compare",
    ownerLink: { href: "/api/data/news", label: "Alphaday's crypto news API" },
    related: ["/compare/santiment", "/compare/best", "/compare/coingecko"],
    providers: ["messari", "alphaday", "coingecko"],
    verdict: {
      them:
        "Pick Messari, now sold through Blockworks, for its research desk, intel events, fundraising and token unlock data, and budget for a sales conversation: its news and full API are custom-priced.",
      us: "Pick Alphaday for the crypto news, governance and security data without the sales call: free, no key, with a sentiment score on every article and an MCP server.",
    },
    lead:
      "Messari's pricing page now redirects to Blockworks Intel, and so do its API and terms pages. Messari's developer docs are still online but marked legacy; the current API is Blockworks'. The short version, checked on 8 December 2026: most data is paid by default, a free account gets $100 of credits for 30 days, Blockworks Pro costs $375 a month billed yearly and includes the asset endpoints, and the full API, MCP and news are priced by sales.",
    sections: [
      {
        heading: "What you get without paying",
        paragraphs: [
          "Blockworks now runs one API, with one key, for what Messari used to sell. Its catalog gives every dataset an access tier: public datasets answer anyone, unpaid ones answer any valid key, and paid ones, the default, need a Lite, Pro or Enterprise plan. A free key therefore reaches only what is marked public or unpaid, at 200 requests a minute, the same allowance as calling with no key. Messari's legacy docs put even asset, market and exchange data under Enterprise.",
        ],
      },
      {
        heading: "What the paid plans cost",
        paragraphs: [
          "What a free account does get is $100 of API and MCP credits, no card needed, which expire 30 days after you claim them: enough to try the full API, not to run on it. Blockworks Pro is $375 a month billed yearly, $4,500 a year, and includes the Assets API endpoints, CSV downloads, research, fundraising data and a mindshare and sentiment tracker, at 600 requests a minute. The full API, MCP access and news sit on custom plans with no public price. Blockworks lists use in products, models and agents only on its custom data plan, so a product built on the data needs that conversation either way.",
          "There is one way in without an account. Messari's legacy docs describe pay-per-request in USDC on Base or Solana through x402: its docs price the news feed at $0.55 a request and the news sources list at nothing. For an agent that needs a handful of Messari articles a day, that can be cheaper than a plan; for a feed polled every few minutes it is not.",
        ],
      },
      {
        heading: "Over MCP",
        paragraphs: [
          "There are now two servers. Messari's own, at mcp.messari.io, needs an Enterprise subscription with its AI Toolkit and exposes four tools: document search, dataset queries, a timeseries catalogue and timeseries data. Blockworks runs a second, at mcp.blockworks.com, with twelve tools behind a sign-in. Alphaday's MCP server needs no key and exposes 61 read-only tools.",
        ],
      },
      {
        heading: "The free alternatives",
        paragraphs: [
          "For crypto news, Alphaday's API returns articles from 49 outlets with a sentiment value on most of them, from an archive of more than 491,000, with no key. Messari's news articles carry a per-asset sentiment score too, but only on Enterprise. Alphaday also carries what a research product draws on: live Snapshot proposals from 51 DAOs, 59 governance forums, a security exploits feed with a written record per incident, 133 project blogs, podcasts and YouTube.",
          "For asset and market data, a free account won't take you far, because Blockworks makes paid the default tier. CoinGecko's free Demo plan gives 10,000 call credits a month with attribution and no commercial licence; Alphaday carries prices and 24-hour, 7-day and 30-day change for 911 ranked coins with no key.",
        ],
      },
      {
        heading: "If you only need asset and market data",
        paragraphs: [
          "If prices, market data and exchanges are all you needed from Messari, you don't need a research platform's plan to get them. Alphaday covers those three areas with no key: prices, market cap and 24-hour, 7-day and 30-day change for 911 ranked coins at `/market/coins/`, more than 140 centralised exchanges with trust scores and volume at `/exchanges/`, and more than 700 token categories at `/coins/categories/`. What it doesn't have is Messari's own asset metrics, profiles and research; if those are what you pay for, keep paying, because the two answer different questions.",
        ],
      },
      {
        heading: "Licence",
        paragraphs: [
          "Blockworks' terms, version 1.1 from 2 December 2026, bar redistributing, reselling or publishing the data except as a plan's exhibit allows, and public use of publishable data needs a Blockworks source label and link. Read them before you put the data in front of anyone else.",
        ],
      },
    ],
    whereTheyWin: [
      "Messari's research, intel events, fundraising rounds and token unlock data have no equivalent in Alphaday.",
      "Its mindshare tracking measures attention from influential X accounts; Alphaday has no social data.",
      "It sells an analyst-built research product, not only data.",
    ],
    rows: ["key", "freeTier", "rateLimit", "paidEntry", "mcp", "dataTypes", "commercial"],
    facts: [],
    requests: [
      {
        provider: "messari",
        status: "needs-paid-key",
        label: "Not run. News is a paid dataset on Blockworks; Messari's legacy docs price it at $0.55 a request in USDC without a plan.",
        docsUrl: "https://docs.messari.io/api-reference/endpoints/news/get-v1-news-feed",
        checkedOn: ON,
      },
      OURS_NEWS,
    ],
    terms: [
      {
        provider: "messari",
        republishing: "forbidden",
        note: "Blockworks' terms bar redistribution except as a plan's exhibit allows.",
        termsUrl: "https://blockworks.com/terms",
        checkedOn: ON,
      },
    ],
    published: ON,
  },

  {
    slot: "P1-8",
    slug: "santiment",
    pillar: "alternative",
    wave: 1,
    title: "Santiment API pricing and plans, compared",
    metaTitle: "Santiment API pricing: free plan limits, Pro and alternatives",
    description:
      "Santiment's free API plan in detail: 1,000 calls a month and a windowed history for restricted metrics. What Pro adds, its MCP server, and where Alphaday overlaps.",
    targetQuery: "santiment api pricing",
    evidence: [
      { source: "planner", query: "santiment api pricing", range: "10–100", on: "2026-12-07" },
      {
        source: "serp",
        test: "C",
        query: "santiment api pricing",
        top10: [
          "app.santiment.net/pricing",
          "academy.santiment.net/products-and-plans",
          "api.santiment.net",
          "spark.money/tools/crypto-api-pricing",
          "cryptint.io/compare/santiment",
          "stalkchain.com/blog",
          "rfp.wiki",
        ],
        verdict: "Four third-party results.",
        on: ON,
      },
    ],
    parent: "/compare",
    ownerLink: { href: "/api/data/developer-activity", label: "Alphaday's developer activity API" },
    related: ["/compare/best/crypto-sentiment-apis", "/compare/messari", "/compare/best"],
    providers: ["santiment", "alphaday", "lunarcrush"],
    verdict: {
      them:
        "Pick Santiment for social sentiment and on-chain metrics per asset; its free plan is real, and Pro is $49 a month.",
      us: "Pick Alphaday for developer activity and news sentiment with no plan to watch: no key, no monthly cap, and an MCP server with 61 read-only tools.",
    },
    lead:
      "Santiment is one of the few crypto analytics APIs with a genuine free plan: 1,000 calls a month, with its documented example working without a key. The catch is a window on its restricted metrics. Here is the plan structure as Santiment's own pages state it on 8 December 2026, what Pro adds for $49 a month, and where Alphaday covers the same ground for free.",
    sections: [
      {
        heading: "The free plan, in detail",
        paragraphs: [
          "The free plan allows 1,000 calls a month, 500 an hour and 100 a minute, counted per account and reset on UTC boundaries. Santiment splits its metrics in two. Free metrics come with full history. Restricted metrics on the free plan show nothing older than a year and nothing from the most recent 30 days, which rules them out for anything live; one paragraph on the same help page says two years instead of one, so check the metric you need.",
          "You don't strictly need a key to start. Santiment's documented example posts a GraphQL query to api.santiment.net with no key, and a caller without a subscription is treated as free. We ran it on 8 December and it answered.",
        ],
      },
      {
        heading: "What Pro adds",
        paragraphs: [
          "Sanbase Pro costs $49 a month, or $529 a year, with a further discount for holders of Santiment's SAN token. On the API it raises the caps to 5,000 calls a month, 1,000 an hour and 100 a minute. Santiment's plan table gives Pro the same restricted-metric window as the free plan, so if you need recent data on restricted metrics, read the higher tiers before you buy.",
        ],
      },
      {
        heading: "The API and the MCP server",
        paragraphs: [
          "Santiment's API is GraphQL: one endpoint, and a `getMetric` query naming the metric, the asset, the time range and the interval. Its MCP server, at api.santiment.net/mcp, signs you in with a Santiment account, and a free account works, at 25 calls a minute, 100 an hour, 500 a day and 2,000 per 30 days. Santiment lists seven tools, for discovering metrics, fetching their data, screening assets and reading trending stories.",
          "Alphaday's API is REST with no key, and its MCP server needs no account; all 61 tools are marked read-only.",
        ],
      },
      {
        heading: "Where the two overlap",
        paragraphs: [
          "Developer activity is the clearest overlap. Santiment measures it as a metric per asset. Alphaday's `/coins/developer-activity/` returns weekly GitHub snapshots per repository, more than 10,000 of them, each with commits over the last four weeks, contributors, open issues, stars and forks, so you can see which repository moved, not only that a project did.",
          "Sentiment is where they differ. Santiment's sentiment comes from social media, aggregated per asset. Alphaday's is a score on each news article, and on each trending keyword in the coverage. One tells you what crypto social media feels; the other, what the press is saying. Alphaday has no social data at all.",
        ],
      },
      {
        heading: "Picking between them",
        paragraphs: [
          "If your question is how crypto social media feels about an asset, and how that changed over months, Santiment is built for it, and its free plan is enough to prototype. If your question is what the press and the project itself are saying right now, from news, blogs, governance forums and podcasts, Alphaday answers it with no cap to plan around. For developer activity, both work: Santiment as a ready metric per asset, Alphaday as repository-level snapshots you can aggregate yourself.",
          "An agent can also use both at once, through their MCP servers: Santiment for the social signal on an asset, Alphaday for the news, governance and exploit records that explain it. Neither needs a paid plan to start, and only Santiment needs an account.",
        ],
      },
      {
        heading: "Licence",
        paragraphs: [
          "Santiment's terms limit its data to your own private use and rule out resale without a corporate subscription. That is why the response to our request isn't shown below. Alphaday has one plan, and it is free.",
        ],
      },
    ],
    whereTheyWin: [
      "Santiment has social volume and social sentiment per asset; Alphaday has no social data.",
      "It has on-chain metrics, which Alphaday doesn't carry.",
      "Its free metrics come with full history, as a time series per asset.",
    ],
    rows: ["key", "freeTier", "rateLimit", "paidEntry", "mcp", "dataTypes", "history", "commercial"],
    facts: [],
    requests: [
      {
        provider: "santiment",
        status: "terms-forbid-response",
        label: "Santiment: runs with no key; response not shown, because its terms limit the data to private use",
        curl: "curl -X POST -H \"Content-Type: application/graphql\" \\\n  --data '{ getMetric(metric: \"dev_activity\"){ timeseriesDataJson(slug: \"ethereum\" from: \"utc_now-60d\" to: \"utc_now-50d\" interval: \"1d\") } }' \\\n  https://api.santiment.net/graphql",
        termsUrl: "https://santiment.net/terms/",
        ranOn: ON,
      },
      OURS_DEV,
    ],
    terms: [
      {
        provider: "santiment",
        republishing: "forbidden",
        note: "Data for your own private use, not for resale.",
        termsUrl: "https://santiment.net/terms/",
        checkedOn: ON,
      },
    ],
    published: ON,
  },

  {
    slot: "P1-26",
    slug: "cryptonews-api",
    pillar: "alternative",
    wave: 1,
    title: "CryptoNews API: pricing, limits and a free alternative",
    metaTitle: "CryptoNews API pricing and limits, and a free alternative",
    description:
      "CryptoNews API's trial, plans and limits as its own pages state them, its sentiment labels and source count, and a crypto news API that needs no key.",
    targetQuery: "cryptonewsapi",
    evidence: [
      { source: "planner", query: "cryptonewsapi", range: "10–100", on: "2026-12-07" },
      {
        source: "serp",
        test: "C",
        query: "cryptonewsapi",
        top10: [
          "cryptonews-api.com",
          "newsdata.io/crypto-news-api",
          "developers.coindesk.com",
          "coingecko.com/learn/best-crypto-news-api",
          "site.financialmodelingprep.com",
          "cryptonews-api.com/documentation",
          "lexisnexis.com",
          "benzinga.com/apis",
          "cryptonews-api.com/pricing",
        ],
        verdict: "Six third-party results.",
        on: ON,
      },
    ],
    parent: "/compare",
    ownerLink: { href: "/api/data/news", label: "Alphaday's crypto news API" },
    related: ["/compare/cryptopanic", "/compare/best/crypto-sentiment-apis", "/compare/coindesk"],
    providers: ["cryptonewsapi", "alphaday", "cryptopanic", "newsapi"],
    verdict: {
      them:
        "Pick CryptoNews API if you want crypto news and videos by ticker with a ready-made positive, negative or neutral label, from $19.99 a month.",
      us: "Pick Alphaday if you want the news with no key and no trial clock: 49 outlets, a sentiment score per article, project blogs, podcasts and governance alongside, and an MCP server.",
    },
    lead:
      "CryptoNews API, at cryptonews-api.com, sells crypto news by ticker with a sentiment label on every article. It has no free plan: a five-day, 100-call trial that becomes a paid plan unless you cancel, then plans from $19.99 a month. Here is what its own pages say, checked on 8 December 2026, and how it compares with a crypto news API you can call with no key.",
    sections: [
      {
        heading: "A trial, not a free tier",
        paragraphs: [
          "Every request needs a token, and the only free access is a one-time trial: five days and 100 calls with every feature, which turns into a paid plan unless you cancel it. That is enough to check the response shape, not to run anything for a week.",
          "Basic costs $19.99 a month for 20,000 calls, and CryptoNews API recommends it for non-commercial projects; paging stops at five pages of results. Historical data, back to December 2020, starts on Premium at $29.99. It publishes monthly call caps but no per-minute limit.",
        ],
      },
      {
        heading: "What it returns",
        paragraphs: [
          "Articles and videos by ticker or in general, each labelled positive, negative or neutral, with per-ticker sentiment analysis on Premium, plus trending headlines, top mentions, events, a daily digest, delayed prices and whale transactions. Its own pages disagree on coverage: the FAQ says more than 30 news sources, the homepage says 50.",
        ],
      },
      {
        heading: "How Alphaday compares",
        paragraphs: [
          "Alphaday's news API needs no token and has no trial clock or monthly cap; use is fair-use. It returns articles from 49 crypto outlets, deduplicated and tagged by project, from an archive of more than 491,000. Sentiment is a value from −2 to 2 with a decimal score, rather than a three-way label, so you can rank by it as well as filter, and most articles carry one.",
          "The rest of the API is what a news-only product doesn't have: 133 project blogs, 118 podcast feeds, 121 YouTube channels, live Snapshot proposals from 51 DAOs, 59 governance forums, a security exploits feed and trending keywords with their own sentiment. Filtering by project works through `?tags=`, which matches a project's keywords, so `?tags=solana` returns coverage that mentions Solana.",
        ],
      },
      {
        heading: "Using the trial well",
        paragraphs: [
          "A hundred calls in five days goes quickly if you page through results. Before you start the trial, write down the questions you need answered: whether your tickers are covered, how the sentiment labels read on articles you already know, how fresh the newest results are, and whether the paging stop at five pages fits how you poll. Then cancel or choose a plan before day five, because the trial converts on its own. With Alphaday you can run the same checks with no clock and no card.",
        ],
      },
      {
        heading: "Moving from CryptoNews API",
        paragraphs: [
          "A ticker filter becomes `?tags=`, matched on the project's keywords. The three-way sentiment label becomes a rule on the sign of `sentiment`, which Alphaday returns as a number from −2 to 2: positive above zero, negative below, neutral at zero, and unknown where an article has no score. Pages come with `?page=` and `?limit=` and no five-page stop.",
          "The videos CryptoNews API bundles live at `/items/videos/` on Alphaday, from 121 YouTube channels, and events at `/items/events/`. Delayed prices map to `/market/coins/`, which carries 24-hour, 7-day and 30-day change. Whale transactions have no equivalent; Alphaday doesn't track wallets.",
        ],
      },
      {
        heading: "The other options",
        paragraphs: [
          "CryptoPanic's plans page starts at $50 a week and lists no free plan, though its other pages still mention one. NewsAPI.org's free Developer plan allows 100 requests a day with a 24-hour delay, for development and testing only, and finds crypto only by keyword across general news, with no sentiment.",
        ],
      },
      {
        heading: "Over MCP and on licence",
        paragraphs: [
          "CryptoNews API's pages mention no MCP server. Alphaday's needs no key: `get_news` for the feed, `get_trending_news` for what is moving, `get_news_summary` for an AI-written briefing over the whole corpus.",
          "On licence, CryptoNews API lets you display its data if you follow each news source's own linking terms: text links, opening in a new window, no implied endorsement. Its FAQ points commercial use to Premium or Business. Alphaday has one plan, and it is free.",
        ],
      },
    ],
    whereTheyWin: [
      "CryptoNews API has crypto videos by ticker, events and whale transactions in the same feed.",
      "Its sentiment comes as a ready label, and Premium adds sentiment analysis per ticker.",
      "It exports to CSV.",
    ],
    rows: ["key", "freeTier", "paidEntry", "rateLimit", "mcp", "dataTypes", "history", "sources", "commercial"],
    facts: [],
    requests: [
      {
        provider: "cryptonewsapi",
        status: "needs-paid-key",
        label: "Not run. Every request needs a token, and the only free access is a trial that converts to a paid plan.",
        docsUrl: "https://cryptonews-api.com/documentation",
        checkedOn: ON,
      },
      OURS_NEWS,
    ],
    terms: [],
    published: ON,
  },
];
