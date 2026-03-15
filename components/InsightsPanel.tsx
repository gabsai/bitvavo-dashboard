"use client";

import { ExchangeVolumeData, GlobalMarketData } from "@/lib/types";

interface InsightsPanelProps {
  exchanges: ExchangeVolumeData[];
  global: GlobalMarketData | null;
}

function generateInsights(
  exchanges: ExchangeVolumeData[],
  global: GlobalMarketData | null
): string[] {
  const insights: string[] = [];
  const sorted = [...exchanges].sort((a, b) => b.volumeBtc - a.volumeBtc);
  const bitvavo = sorted.find((e) => e.id === "bitvavo");

  if (!bitvavo) return insights;

  const bitvavoRank = sorted.indexOf(bitvavo) + 1;
  insights.push(
    `Bitvavo ranks #${bitvavoRank} of ${sorted.length} tracked exchanges by 24h volume`
  );

  if (bitvavo.trustRank !== null) {
    insights.push(`Bitvavo holds a global trust rank of #${bitvavo.trustRank}`);
  }

  const totalTrackedVolume = sorted.reduce((s, e) => s + e.volumeBtc, 0);
  if (totalTrackedVolume > 0) {
    const share = ((bitvavo.volumeBtc / totalTrackedVolume) * 100).toFixed(2);
    insights.push(
      `Bitvavo captures ${share}% of tracked exchange volume (${sorted.length} exchanges)`
    );
  }

  if (global && global.totalVolumeUsd > 0) {
    // Rough BTC price estimate from volume data isn't available, so show relative context
    insights.push(
      `Global 24h trading volume is $${(global.totalVolumeUsd / 1e9).toFixed(1)}B across ${global.markets.toLocaleString()} markets`
    );
  }

  // Coin/pair comparisons
  const withCoins = sorted.filter((e) => e.coins !== null);
  if (bitvavo.coins !== null && withCoins.length > 1) {
    const maxCoins = Math.max(...withCoins.map((e) => e.coins!));
    const leader = withCoins.find((e) => e.coins === maxCoins);
    if (leader && leader.id !== "bitvavo") {
      insights.push(
        `${leader.name} lists ${maxCoins} coins vs Bitvavo's ${bitvavo.coins} — a gap of ${maxCoins - bitvavo.coins}`
      );
    }
  }

  const withPairs = sorted.filter((e) => e.pairs !== null);
  if (bitvavo.pairs !== null && withPairs.length > 1) {
    const maxPairs = Math.max(...withPairs.map((e) => e.pairs!));
    const leader = withPairs.find((e) => e.pairs === maxPairs);
    if (leader && leader.id !== "bitvavo") {
      insights.push(
        `${leader.name} offers ${maxPairs} trading pairs vs Bitvavo's ${bitvavo.pairs}`
      );
    }
  }

  // Volume leader comparison
  if (sorted[0].id !== "bitvavo" && sorted[0].volumeBtc > 0) {
    const ratio = sorted[0].volumeBtc / bitvavo.volumeBtc;
    insights.push(
      `${sorted[0].name} trades ${ratio.toFixed(1)}x Bitvavo's volume`
    );
  }

  return insights;
}

export default function InsightsPanel({ exchanges, global }: InsightsPanelProps) {
  const insights = generateInsights(exchanges, global);

  if (insights.length === 0) return null;

  return (
    <div className="rounded-xl bg-gradient-to-r from-blue-950/40 to-indigo-950/40 p-5 ring-1 ring-blue-900/30">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-400">
        Key Insights
      </h2>
      <ul className="space-y-2">
        {insights.map((insight, i) => (
          <li key={i} className="flex items-start gap-2 text-sm text-gray-300">
            <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-400" />
            {insight}
          </li>
        ))}
      </ul>
    </div>
  );
}
