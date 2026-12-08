import type { ComparePage, Fact } from "./types";

/**
 * P3 · Crypto sentiment APIs. Facts read on each provider's own pages on
 * 8 December 2026; requests run that day. The "what it covers" row is set per
 * page to say what each provider's sentiment actually is.
 */

const ON = "2026-12-08";

const what = (provider: string, value: string, sourceUrl: string): Fact => ({
  provider,
  row: "dataTypes",
  value,
  sourceUrl,
  checkedOn: ON,
});

export const SENTIMENT_PAGES: ComparePage[] = [
  {
    slot: "P3-13",
    slug: "crypto-sentiment-apis",
    pillar: "best",
    wave: 1,
    title: "Crypto sentiment APIs, compared",
    metaTitle: "Crypto sentiment APIs compared: news, social and fear & greed",
    description:
      "Seven crypto sentiment APIs side by side: what each one measures, its scale, what it costs, and which need no key. Each fact read on the provider's own pages.",
    targetQuery: "crypto sentiment api",
    evidence: [
      { source: "planner", query: "crypto sentiment api", range: "10–100", on: "2026-12-07" },
      { source: "autocomplete", seed: "crypto sentiment api", suggestion: "crypto sentiment api free", on: "2026-12-07" },
      {
        source: "serp",
        test: "A",
        query: "crypto sentiment api",
        top10: [
          "stockgeist.ai/crypto-sentiment-api",
          "developers.coindesk.com",
          "docs.messari.io/api-reference",
          "coinapi.io/use-case/sentiment-analysis",
          "perception.to/crypto-sentiment-api",
          "api.santiment.net",
          "docs.cryptoquant.com/sentiment",
          "coinmarketcap.com/charts/fear-and-greed-index",
        ],
        verdict: "Product pages rank, but no Alphaday page targets the query, so the comparison takes it.",
        on: ON,
      },
    ],
    parent: "/compare/best",
    ownerLink: { href: "/api/data/news", label: "Alphaday's crypto news API, with sentiment" },
    related: ["/compare/santiment", "/compare/cryptopanic", "/compare/cryptonews-api"],
    providers: ["alphaday", "santiment", "lunarcrush", "alternativeme", "cryptopanic", "cryptonewsapi", "messari"],
    verdict: {
      them:
        "Pick Santiment or LunarCrush when you need social sentiment per asset, Alternative.me for the Bitcoin fear & greed index at its source and with its history, and CryptoPanic for its readers' votes.",
      us: "Pick Alphaday for news sentiment with no key: a score on most articles from 49 outlets, and on each trending keyword in the coverage.",
    },
    lead:
      "A crypto sentiment API can mean three different measurements: the tone of news articles, the mood of social media, or a single market index like fear & greed. The seven APIs below each measure one or two of those, on different scales, at prices from nothing to a sales call. Every fact was read on the provider's own pages on 8 December 2026.",
    sections: [
      {
        heading: "Three things called sentiment",
        paragraphs: [
          "News sentiment scores the articles themselves. Alphaday puts a value from −2 to 2, with a decimal score, on news articles from 49 outlets as they are ingested; CryptoNews API labels each article positive, negative or neutral; Messari's news feed carries a per-asset score on Enterprise.",
          "Social sentiment measures what people post. Santiment aggregates it per asset from social media into metrics you can chart. LunarCrush scores every social post and news item from 1 to 5. CryptoPanic sits between the two: it aggregates news, and its readers vote on each post, which feeds a PanicScore from 0 to 100.",
          "A market index compresses everything into one number. Alternative.me's Fear & Greed Index scores Bitcoin from 0 to 100 each day from inputs including volatility, social media, dominance and search trends. Alphaday's fear & greed endpoint is not a third index: it re-serves Alternative.me's value for Bitcoin and ethereumfear.com's for Ethereum, current value only.",
        ],
      },
      {
        heading: "Which ones are free",
        paragraphs: [
          "Three are usable for free. Alphaday needs no key and has no tiers. Alternative.me needs no key, allows 60 requests a minute and asks for attribution next to the data, and says the API will stay free. Santiment's free plan gives 1,000 calls a month, but its restricted metrics show nothing older than a year and nothing from the last 30 days, which matters for live sentiment.",
          "The rest are paid. CryptoNews API has a five-day, 100-call trial, then $19.99 a month. CryptoPanic's plans page starts at $50 a week. LunarCrush starts at $90 a month, or $5 a day. Messari's news sentiment needs an Enterprise plan, now sold through Blockworks.",
        ],
      },
      {
        heading: "Scales don't line up",
        paragraphs: [
          "If you combine sources, normalise first. Alphaday's −2 to 2 has a sign and a size, so you can rank articles by it. CryptoNews API's three labels can be filtered but not ranked. LunarCrush's 1 to 5 puts neutral at 3. CryptoPanic's votes are counts that grow over time, so a post's sentiment changes after you read it. Fear & greed indexes are 0 to 100 with named bands such as Extreme Fear.",
          "Coverage differs too. Not every Alphaday article carries a score: about one in fourteen of the newest hundred had none on the day we checked. Treat a missing score as unknown, not neutral.",
        ],
      },
      {
        heading: "Sentiment on what is trending",
        paragraphs: [
          "Alphaday adds one more layer: each trending keyword in the coverage carries its own score, so you can see the tone of what is being discussed, not only of single articles. On 8 December the top three were the SEC at 0.31, the Fed at −0.15 and Near at 0.10. A narrative tracker can follow a keyword's score day to day without reading a single article.",
        ],
      },
      {
        heading: "Over MCP",
        paragraphs: [
          "Four of the seven run official MCP servers. Alphaday's needs no key and exposes `get_news`, `get_trending_keywords` and `get_fear_greed_index` among its 61 read-only tools. Santiment's works with a free account, at 500 calls a day. LunarCrush's needs a paid key, and Messari's needs Enterprise. CryptoPanic, CryptoNews API and Alternative.me publish none.",
        ],
      },
      {
        heading: "Picking one",
        paragraphs: [
          "A trading bot reacting to headlines needs a score the moment the article lands: news sentiment, from Alphaday, or CryptoNews API on a paid plan. A research dashboard tracking how a token is talked about needs social sentiment over time: Santiment, or LunarCrush on a paid plan. A market-mood widget needs one index: Alternative.me's, which is where Alphaday's Bitcoin value comes from, and which comes with its history.",
        ],
      },
    ],
    whereTheyWin: [
      "Santiment and LunarCrush measure social sentiment, which Alphaday doesn't carry at all.",
      "Alternative.me is the source of Alphaday's Bitcoin fear & greed value, and it serves the history too; Alphaday's endpoint returns the current value only.",
      "CryptoPanic's reader votes record how people reacted, not only how an article reads.",
      "LunarCrush scores individual social posts and creators.",
    ],
    rows: ["key", "freeTier", "paidEntry", "dataTypes", "mcp"],
    facts: [
      what(
        "alphaday",
        "News: −2 to 2 with a decimal score on most articles, from 49 outlets. Trending keywords: a score each. Its fear & greed values are Alternative.me's (BTC) and ethereumfear.com's (ETH).",
        "https://alphaday.com/api/data/fear-greed",
      ),
      what(
        "santiment",
        "Social sentiment metrics per asset from social media, and trending stories split bullish and bearish.",
        "https://academy.santiment.net/mcp-connector/",
      ),
      what("lunarcrush", "A sentiment from 1 to 5 on each social post and news item; 3 is neutral.", "https://lunarcrush.com/en/developers/api/public/topic/:topic/news/v1"),
      what("alternativeme", "One daily Fear & Greed Index for Bitcoin, 0 to 100, with history.", "https://alternative.me/crypto/fear-and-greed-index/"),
      what(
        "cryptopanic",
        "Reader votes on each post, bullish and bearish filters, and a PanicScore from 0 to 100.",
        "https://cryptopanic.com/developers/api/",
      ),
      what(
        "cryptonewsapi",
        "Positive, negative or neutral on every article and video; per-ticker analysis on Premium.",
        "https://cryptonews-api.com/faq",
      ),
      what(
        "messari",
        "A per-asset sentiment score on news articles, on Enterprise; mindshare from X accounts.",
        "https://docs.messari.io/api-reference/endpoints/news/get-v1-news-feed",
      ),
    ],
    requests: [
      {
        provider: "alphaday",
        status: "ran",
        label: "Alphaday news sentiment: no key",
        curl: "curl https://api.alphaday.com/items/news/?limit=2",
        response:
          '{\n  "results": [\n    { "title": "…", "source": { "name": "Incrypted" }, "published_at": "2026-12-08T14:08:00Z",\n      "sentiment": -2, "sentiment_score": "-0.78" },\n    ...\n  ]\n}',
        ranOn: ON,
      },
      {
        provider: "alphaday",
        status: "ran",
        label: "Alphaday fear & greed: no key, re-serving two outside indexes",
        curl: "curl https://api.alphaday.com/market/fear-greed/",
        response:
          '{\n  "total": 2,\n  "results": [\n    { "asset": "BTC", "value": 7, "value_classification": "Extreme Fear", "timestamp": "2026-12-08T00:00:00Z" },\n    { "asset": "ETH", "value": 18, "value_classification": "Extreme Fear", "timestamp": "2026-12-08T00:00:27Z" }\n  ]\n}',
        attribution: "Bitcoin: Crypto Fear & Greed Index by Alternative.me. Ethereum: ethereumfear.com.",
        ranOn: ON,
      },
      {
        provider: "alternativeme",
        status: "ran",
        label: "Alternative.me Fear & Greed: no key",
        curl: 'curl "https://api.alternative.me/fng/?limit=2"',
        response:
          '{ "name": "Fear and Greed Index",\n  "data": [\n    { "value": "7", "value_classification": "Extreme Fear", "timestamp": "1796688000" },\n    { "value": "6", "value_classification": "Extreme Fear", "timestamp": "1796601600" }\n  ] }',
        attribution: "Crypto Fear & Greed Index by Alternative.me",
        ranOn: ON,
      },
      {
        provider: "lunarcrush",
        status: "needs-paid-key",
        label: "Not run. Every LunarCrush call needs a key, and it has no free plan.",
        docsUrl: "https://lunarcrush.com/en/developers/api/public/topic/:topic/news/v1",
        checkedOn: ON,
      },
    ],
    terms: [
      {
        provider: "alternativeme",
        republishing: "attribution",
        note: "Shown with attribution next to the data, as Alternative.me asks.",
        termsUrl: "https://alternative.me/crypto/fear-and-greed-index/",
        checkedOn: ON,
      },
    ],
    published: ON,
  },
];
