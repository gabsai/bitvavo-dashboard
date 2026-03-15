export interface ExchangeConfig {
  id: string;
  name: string;
  color: string;
  logoUrl?: string;
}

export interface TickerData {
  base: string;
  target: string;
  volume: number;
  lastPrice: number;
  spreadPercentage: number | null;
  tradeUrl: string | null;
}

export interface ExchangeVolumeData {
  id: string;
  name: string;
  color: string;
  volumeBtc: number;
  trustScore: number | null;
  trustRank: number | null;
  country: string | null;
  url: string | null;
  yearEstablished: number | null;
  coins: number | null;
  pairs: number | null;
  image: string | null;
  description: string | null;
  tickers: TickerData[];
}

export interface GlobalMarketData {
  totalMarketCapUsd: number;
  totalVolumeUsd: number;
  btcDominance: number;
  marketCapChangePercent24h: number;
  activeCryptocurrencies: number;
  markets: number;
}

export interface DashboardResponse {
  exchanges: ExchangeVolumeData[];
  global: GlobalMarketData | null;
  fetchedAt: string;
}

export interface ExchangesResponse {
  data: ExchangeVolumeData[];
  fetchedAt: string;
}

export interface TrendPoint {
  date: string;
  values: Record<string, number>;
}

export interface CountryTrend {
  geo: string;
  geoName: string;
  timeline: TrendPoint[];
  averages: Record<string, number>;
}

export interface TrendsMomentum {
  exchange: string;
  recentAvg: number;
  fullAvg: number;
  delta: number;
  direction: "up" | "down" | "flat";
}

export interface CountrySearchShare {
  geo: string;
  geoName: string;
  shares: Record<string, number>;
  leader: string;
}

export interface TrendsInsightsData {
  momentum: TrendsMomentum[];
  countryShares: CountrySearchShare[];
  bitvavoLeadsIn: string[];
  bitvavoOverallShare: number;
}

export interface SearchTrendsResponse {
  countries: CountryTrend[];
  keywords: string[];
  insights: TrendsInsightsData;
  fetchedAt: string;
}
