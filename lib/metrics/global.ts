import { GlobalMarketData } from "@/lib/types";

const COINGECKO_BASE = "https://api.coingecko.com/api/v3";

export async function fetchGlobalData(): Promise<GlobalMarketData> {
  const apiKey = process.env.COINGECKO_API_KEY;
  const headers: Record<string, string> = { Accept: "application/json" };
  if (apiKey) {
    headers["x-cg-demo-api-key"] = apiKey;
  }

  const res = await fetch(`${COINGECKO_BASE}/global`, { headers });

  if (!res.ok) {
    throw new Error(`CoinGecko /global returned ${res.status}`);
  }

  const json = await res.json();
  const d = json.data;

  return {
    totalMarketCapUsd: d.total_market_cap?.usd ?? 0,
    totalVolumeUsd: d.total_volume?.usd ?? 0,
    btcDominance: d.market_cap_percentage?.btc ?? 0,
    marketCapChangePercent24h: d.market_cap_change_percentage_24h_usd ?? 0,
    activeCryptocurrencies: d.active_cryptocurrencies ?? 0,
    markets: d.markets ?? 0,
  };
}
