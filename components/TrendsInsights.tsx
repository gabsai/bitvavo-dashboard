"use client";

import { TrendsInsightsData } from "@/lib/types";

interface TrendsInsightsProps {
  insights: TrendsInsightsData;
}

export default function TrendsInsights({ insights }: TrendsInsightsProps) {
  const { momentum, countryShares, bitvavoLeadsIn, bitvavoOverallShare } =
    insights;

  const bitvavoMomentum = momentum.find((m) => m.exchange === "Bitvavo");
  const topCompetitor = momentum
    .filter((m) => m.exchange !== "Bitvavo")
    .sort((a, b) => b.fullAvg - a.fullAvg)[0];

  // Find the highest non-Bitvavo share across all countries
  const competitorShares: Record<string, number[]> = {};
  for (const cs of countryShares) {
    for (const [kw, share] of Object.entries(cs.shares)) {
      if (kw !== "Bitvavo") {
        if (!competitorShares[kw]) competitorShares[kw] = [];
        competitorShares[kw].push(share);
      }
    }
  }
  let topCompetitorName = topCompetitor?.exchange ?? "—";
  let topCompetitorShare = 0;
  for (const [kw, shares] of Object.entries(competitorShares)) {
    const avg = shares.reduce((a, b) => a + b, 0) / shares.length;
    if (avg > topCompetitorShare) {
      topCompetitorShare = Math.round(avg * 10) / 10;
      topCompetitorName = kw;
    }
  }

  const directionArrow =
    bitvavoMomentum?.direction === "up"
      ? "↑"
      : bitvavoMomentum?.direction === "down"
        ? "↓"
        : "→";
  const directionColor =
    bitvavoMomentum?.direction === "up"
      ? "text-green-400"
      : bitvavoMomentum?.direction === "down"
        ? "text-red-400"
        : "text-gray-400";

  // Generate bullet insights
  const bullets: string[] = [];
  if (bitvavoLeadsIn.length > 0) {
    bullets.push(`Bitvavo leads search interest in ${bitvavoLeadsIn.join(", ")}`);
  } else {
    bullets.push("Bitvavo trails competitors in all tracked markets");
  }
  if (bitvavoMomentum) {
    bullets.push(
      `Bitvavo momentum is ${bitvavoMomentum.direction} (${bitvavoMomentum.delta > 0 ? "+" : ""}${bitvavoMomentum.delta} points, 3mo vs 12mo)`
    );
  }
  for (const cs of countryShares) {
    if (cs.leader !== "Bitvavo") {
      bullets.push(
        `${cs.leader} leads in ${cs.geoName} with ${cs.shares[cs.leader]}% search share`
      );
    }
  }
  // Opportunity callouts: Bitvavo trending up but doesn't lead
  if (bitvavoMomentum?.direction === "up") {
    const trailingCountries = countryShares
      .filter((cs) => cs.leader !== "Bitvavo")
      .map((cs) => cs.geoName);
    if (trailingCountries.length > 0) {
      bullets.push(
        `Opportunity: Bitvavo is trending up but still trails in ${trailingCountries.join(", ")}`
      );
    }
  }

  return (
    <div className="space-y-4">
      {/* Metric Cards */}
      <div className="grid gap-4 sm:grid-cols-4">
        {/* Bitvavo Search Share */}
        <div className="rounded-lg bg-blue-950/30 p-4 ring-1 ring-blue-900/30">
          <div className="text-2xl font-bold text-blue-400">
            {bitvavoOverallShare}%
          </div>
          <div className="mt-1 text-xs text-gray-400">
            Bitvavo Search Share
          </div>
        </div>

        {/* Markets Led */}
        <div
          className={`rounded-lg p-4 ring-1 ${
            bitvavoLeadsIn.length > 0
              ? "bg-green-950/30 ring-green-900/30"
              : "bg-amber-950/30 ring-amber-900/30"
          }`}
        >
          <div
            className={`text-2xl font-bold ${
              bitvavoLeadsIn.length > 0 ? "text-green-400" : "text-amber-400"
            }`}
          >
            {bitvavoLeadsIn.length}
          </div>
          <div className="mt-1 text-xs text-gray-400">Markets Led</div>
          {bitvavoLeadsIn.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {bitvavoLeadsIn.map((name) => (
                <span
                  key={name}
                  className="rounded bg-green-900/40 px-1.5 py-0.5 text-xs text-green-300"
                >
                  {name}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Bitvavo Momentum */}
        <div className="rounded-lg bg-gray-800/50 p-4 ring-1 ring-gray-700/50">
          <div className="flex items-baseline gap-1.5">
            <span className={`text-2xl font-bold ${directionColor}`}>
              {directionArrow}
            </span>
            <span className={`text-lg font-bold ${directionColor}`}>
              {bitvavoMomentum
                ? `${bitvavoMomentum.delta > 0 ? "+" : ""}${bitvavoMomentum.delta}`
                : "—"}
            </span>
          </div>
          <div className="mt-1 text-xs text-gray-400">
            Bitvavo Momentum (3mo vs 12mo)
          </div>
        </div>

        {/* Top Competitor */}
        <div className="rounded-lg bg-gray-800/50 p-4 ring-1 ring-gray-700/50">
          <div className="text-2xl font-bold text-gray-300">
            {topCompetitorShare}%
          </div>
          <div className="mt-1 text-xs text-gray-400">
            Top Competitor: {topCompetitorName}
          </div>
        </div>
      </div>

      {/* Bullet Insights */}
      <div className="rounded-xl bg-gradient-to-r from-blue-950/40 to-indigo-950/40 p-5 ring-1 ring-blue-900/30">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-blue-400">
          Search Insights
        </h2>
        <ul className="space-y-2">
          {bullets.map((bullet, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-sm text-gray-300"
            >
              <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-400" />
              {bullet}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
