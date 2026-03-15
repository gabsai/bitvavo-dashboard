"use client";

import { ExchangeVolumeData } from "@/lib/types";

interface PairOverlapProps {
  exchanges: ExchangeVolumeData[];
}

export default function PairOverlap({ exchanges }: PairOverlapProps) {
  const exchangePairs = exchanges.map((e) => ({
    id: e.id,
    name: e.name,
    color: e.color,
    pairs: new Set(e.tickers.map((t) => `${t.base}/${t.target}`)),
  }));

  const allPairs = new Set<string>();
  exchangePairs.forEach((e) => e.pairs.forEach((p) => allPairs.add(p)));

  const bitvavo = exchangePairs.find((e) => e.id === "bitvavo");
  if (!bitvavo || bitvavo.pairs.size === 0) {
    return null;
  }

  const competitors = exchangePairs.filter((e) => e.id !== "bitvavo");

  // Pairs Bitvavo has that competitors don't
  const uniqueToBitvavo = [...bitvavo.pairs].filter(
    (p) => !competitors.some((c) => c.pairs.has(p))
  );

  // Pairs competitors have that Bitvavo doesn't
  const missingFromBitvavo: { pair: string; availableOn: string[] }[] = [];
  const competitorPairs = new Set<string>();
  competitors.forEach((c) => c.pairs.forEach((p) => competitorPairs.add(p)));

  [...competitorPairs]
    .filter((p) => !bitvavo.pairs.has(p))
    .forEach((pair) => {
      const availableOn = competitors
        .filter((c) => c.pairs.has(pair))
        .map((c) => c.name);
      missingFromBitvavo.push({ pair, availableOn });
    });

  // Shared with all
  const sharedWithAll = [...bitvavo.pairs].filter(
    (p) => competitors.every((c) => c.pairs.has(p))
  );

  return (
    <div className="space-y-4">
      <div className="rounded-xl bg-gray-900 p-5 ring-1 ring-gray-800">
        <h3 className="mb-3 text-sm font-semibold text-gray-300">
          Pair Coverage (Top Trading Pairs)
        </h3>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-lg bg-green-950/30 p-4 ring-1 ring-green-900/30">
            <div className="text-2xl font-bold text-green-400">{uniqueToBitvavo.length}</div>
            <div className="mt-1 text-xs text-gray-400">Unique to Bitvavo</div>
            {uniqueToBitvavo.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {uniqueToBitvavo.slice(0, 8).map((p) => (
                  <span key={p} className="rounded bg-green-900/40 px-1.5 py-0.5 text-xs font-mono text-green-300">
                    {p}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-lg bg-blue-950/30 p-4 ring-1 ring-blue-900/30">
            <div className="text-2xl font-bold text-blue-400">{sharedWithAll.length}</div>
            <div className="mt-1 text-xs text-gray-400">Shared with all</div>
            {sharedWithAll.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {sharedWithAll.slice(0, 8).map((p) => (
                  <span key={p} className="rounded bg-blue-900/40 px-1.5 py-0.5 text-xs font-mono text-blue-300">
                    {p}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-lg bg-amber-950/30 p-4 ring-1 ring-amber-900/30">
            <div className="text-2xl font-bold text-amber-400">{missingFromBitvavo.length}</div>
            <div className="mt-1 text-xs text-gray-400">Missing from Bitvavo</div>
            {missingFromBitvavo.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {missingFromBitvavo.slice(0, 8).map(({ pair }) => (
                  <span key={pair} className="rounded bg-amber-900/40 px-1.5 py-0.5 text-xs font-mono text-amber-300">
                    {pair}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
