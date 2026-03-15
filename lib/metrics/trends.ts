import { interestOverTime } from "google-trends-api";
import { CountryTrend, SearchTrendsResponse, TrendPoint } from "@/lib/types";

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

  return {
    countries,
    keywords: KEYWORDS,
    fetchedAt: new Date().toISOString(),
  };
}
