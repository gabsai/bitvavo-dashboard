import { interestOverTime } from "google-trends-api";
import {
  CountryTrend,
  CountrySearchShare,
  SearchTrendsResponse,
  TrendPoint,
  TrendsInsightsData,
  TrendsMomentum,
} from "@/lib/types";

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const KEYWORDS = ["Bitvavo", "Kraken", "Coinbase", "Bitstamp"];

const GEOS: { code: string; name: string }[] = [
  { code: "NL", name: "Netherlands" },
  { code: "DE", name: "Germany" },
  { code: "FR", name: "France" },
  { code: "GB", name: "United Kingdom" },
  { code: "ES", name: "Spain" },
];

async function fetchCountryTrend(
  geo: { code: string; name: string }
): Promise<CountryTrend> {
  const now = new Date();
  const oneYearAgo = new Date(now);
  oneYearAgo.setFullYear(now.getFullYear() - 1);

  const raw = await interestOverTime({
    keyword: KEYWORDS,
    startTime: oneYearAgo,
    endTime: now,
    geo: geo.code,
  });

  const parsed = JSON.parse(raw);
  const timelineData = parsed.default?.timelineData ?? [];

  const timeline: TrendPoint[] = timelineData.map(
    (point: { formattedAxisTime: string; value: number[] }) => {
      const values: Record<string, number> = {};
      KEYWORDS.forEach((kw, i) => {
        values[kw] = point.value[i] ?? 0;
      });
      return {
        date: point.formattedAxisTime,
        values,
      };
    }
  );

  // Compute averages per keyword
  const averages: Record<string, number> = {};
  for (const kw of KEYWORDS) {
    const vals = timeline.map((t) => t.values[kw]);
    averages[kw] =
      vals.length > 0
        ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length)
        : 0;
  }

  return {
    geo: geo.code,
    geoName: geo.name,
    timeline,
    averages,
  };
}

function computeTrendsInsights(
  countries: CountryTrend[],
  keywords: string[]
): TrendsInsightsData {
  // Momentum: compare last ~13 points (3 months) vs full year per exchange
  const momentum: TrendsMomentum[] = keywords.map((kw) => {
    const allVals: number[] = [];
    for (const c of countries) {
      for (const t of c.timeline) {
        allVals.push(t.values[kw] ?? 0);
      }
    }
    const fullAvg =
      allVals.length > 0
        ? allVals.reduce((a, b) => a + b, 0) / allVals.length
        : 0;
    const recentSlice = allVals.slice(-13 * countries.length);
    const recentAvg =
      recentSlice.length > 0
        ? recentSlice.reduce((a, b) => a + b, 0) / recentSlice.length
        : 0;
    const delta = Math.round((recentAvg - fullAvg) * 10) / 10;
    const direction: TrendsMomentum["direction"] =
      delta > 2 ? "up" : delta < -2 ? "down" : "flat";
    return {
      exchange: kw,
      recentAvg: Math.round(recentAvg * 10) / 10,
      fullAvg: Math.round(fullAvg * 10) / 10,
      delta,
      direction,
    };
  });

  // Search share per country
  const countryShares: CountrySearchShare[] = countries.map((c) => {
    const total = Object.values(c.averages).reduce((a, b) => a + b, 0);
    const shares: Record<string, number> = {};
    for (const kw of keywords) {
      shares[kw] = total > 0 ? Math.round(((c.averages[kw] ?? 0) / total) * 1000) / 10 : 0;
    }
    let leader = keywords[0];
    let maxShare = 0;
    for (const kw of keywords) {
      if (shares[kw] > maxShare) {
        maxShare = shares[kw];
        leader = kw;
      }
    }
    return { geo: c.geo, geoName: c.geoName, shares, leader };
  });

  // Bitvavo summary
  const bitvavoLeadsIn = countryShares
    .filter((cs) => cs.leader === "Bitvavo")
    .map((cs) => cs.geoName);

  const totalAllCountries = countries.reduce(
    (sum, c) => sum + Object.values(c.averages).reduce((a, b) => a + b, 0),
    0
  );
  const totalBitvavo = countries.reduce(
    (sum, c) => sum + (c.averages["Bitvavo"] ?? 0),
    0
  );
  const bitvavoOverallShare =
    totalAllCountries > 0
      ? Math.round((totalBitvavo / totalAllCountries) * 1000) / 10
      : 0;

  return { momentum, countryShares, bitvavoLeadsIn, bitvavoOverallShare };
}

export async function fetchSearchTrends(): Promise<SearchTrendsResponse> {
  const countries: CountryTrend[] = [];

  for (let i = 0; i < GEOS.length; i++) {
    if (i > 0) await sleep(500);

    try {
      const trend = await fetchCountryTrend(GEOS[i]);
      countries.push(trend);
    } catch (err) {
      console.error(`Failed to fetch trends for ${GEOS[i].code}:`, err);
      countries.push({
        geo: GEOS[i].code,
        geoName: GEOS[i].name,
        timeline: [],
        averages: Object.fromEntries(KEYWORDS.map((kw) => [kw, 0])),
      });
    }
  }

  const insights = computeTrendsInsights(countries, KEYWORDS);

  return {
    countries,
    keywords: KEYWORDS,
    insights,
    fetchedAt: new Date().toISOString(),
  };
}
