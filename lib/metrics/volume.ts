import { ExchangeConfig, ExchangeVolumeData, TickerData } from "@/lib/types";

const COINGECKO_BASE = "https://api.coingecko.com/api/v3";

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function extractTopTickers(tickers: unknown[], limit = 10): TickerData[] {
  if (!Array.isArray(tickers)) return [];

  return (tickers as Record<string, unknown>[])
    .map((t) => ({
      base: String(t.base ?? ""),
      target: String(t.target ?? ""),
      volume: Number((t.converted_volume as Record<string, unknown>)?.usd ?? 0),
      lastPrice: Number((t.converted_last as Record<string, unknown>)?.usd ?? 0),
      spreadPercentage: t.bid_ask_spread_percentage != null ? Number(t.bid_ask_spread_percentage) : null,
      tradeUrl: t.trade_url ? String(t.trade_url) : null,
    }))
    .sort((a, b) => b.volume - a.volume)
    .slice(0, limit);
}

async function fetchExchangeVolume(
  exchange: ExchangeConfig,
  apiKey?: string
): Promise<ExchangeVolumeData> {
  const headers: Record<string, string> = {
    Accept: "application/json",
  };
  if (apiKey) {
    headers["x-cg-demo-api-key"] = apiKey;
  }

  const res = await fetch(`${COINGECKO_BASE}/exchanges/${exchange.id}`, {
    headers,
  });

  if (!res.ok) {
    throw new Error(`CoinGecko returned ${res.status} for ${exchange.id}`);
  }

  const data = await res.json();

  return {
    id: exchange.id,
    name: exchange.name,
    color: exchange.color,
    volumeBtc: data.trade_volume_24h_btc ?? 0,
    trustScore: data.trust_score ?? null,
    trustRank: data.trust_score_rank ?? null,
    country: data.country ?? null,
    url: data.url ?? null,
    yearEstablished: data.year_established ?? null,
    coins: typeof data.coins === "number" ? data.coins : null,
    pairs: typeof data.pairs === "number" ? data.pairs : null,
    image: data.image ?? null,
    description: typeof data.description === "string" ? data.description : null,
    tickers: extractTopTickers(data.tickers ?? []),
  };
}

function emptyExchange(exchange: ExchangeConfig): ExchangeVolumeData {
  return {
    id: exchange.id,
    name: exchange.name,
    color: exchange.color,
    volumeBtc: 0,
    trustScore: null,
    trustRank: null,
    country: null,
    url: null,
    yearEstablished: null,
    coins: null,
    pairs: null,
    image: null,
    description: null,
    tickers: [],
  };
}

export async function fetchAllVolumes(
  exchanges: ExchangeConfig[]
): Promise<ExchangeVolumeData[]> {
  const apiKey = process.env.COINGECKO_API_KEY;
  const results: ExchangeVolumeData[] = [];

  for (let i = 0; i < exchanges.length; i++) {
    if (i > 0) await sleep(150);

    try {
      const data = await fetchExchangeVolume(exchanges[i], apiKey);
      results.push(data);
    } catch (err) {
      console.error(`Failed to fetch ${exchanges[i].id}:`, err);
      results.push(emptyExchange(exchanges[i]));
    }
  }

  return results;
}
