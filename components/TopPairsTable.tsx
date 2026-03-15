"use client";

import { useState } from "react";
import { ExchangeVolumeData } from "@/lib/types";

interface TopPairsTableProps {
  exchanges: ExchangeVolumeData[];
}

function formatUsd(n: number): string {
  if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `$${(n / 1e6).toFixed(2)}M`;
  if (n >= 1e3) return `$${(n / 1e3).toFixed(1)}K`;
  return `$${n.toFixed(2)}`;
}

export default function TopPairsTable({ exchanges }: TopPairsTableProps) {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      {exchanges
        .sort((a, b) => b.volumeBtc - a.volumeBtc)
        .map((exchange) => {
          const isOpen = expanded === exchange.id;
          return (
            <div key={exchange.id} className="rounded-xl bg-gray-900 ring-1 ring-gray-800">
              <button
                onClick={() => setExpanded(isOpen ? null : exchange.id)}
                className="flex w-full items-center justify-between px-5 py-3 text-left transition-colors hover:bg-gray-800/50"
              >
                <div className="flex items-center gap-2">
                  <div
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: exchange.color }}
                  />
                  <span className="font-medium text-gray-200">{exchange.name}</span>
                  <span className="text-xs text-gray-500">
                    {exchange.tickers.length} top pairs
                  </span>
                </div>
                <svg
                  className={`h-4 w-4 text-gray-500 transition-transform ${isOpen ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {isOpen && (
                <div className="border-t border-gray-800 px-5 py-3">
                  {exchange.tickers.length === 0 ? (
                    <p className="text-sm text-gray-500">No ticker data available</p>
                  ) : (
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="text-gray-500">
                          <th className="pb-2 text-left font-medium">Pair</th>
                          <th className="pb-2 text-right font-medium">Price</th>
                          <th className="pb-2 text-right font-medium">24h Volume</th>
                          <th className="pb-2 text-right font-medium">Spread</th>
                        </tr>
                      </thead>
                      <tbody>
                        {exchange.tickers.map((t, i) => (
                          <tr key={i} className="border-t border-gray-800/50">
                            <td className="py-2 font-mono text-gray-200">
                              {t.base}/{t.target}
                            </td>
                            <td className="py-2 text-right text-gray-300">
                              {formatUsd(t.lastPrice)}
                            </td>
                            <td className="py-2 text-right font-mono text-gray-300">
                              {formatUsd(t.volume)}
                            </td>
                            <td className="py-2 text-right text-gray-400">
                              {t.spreadPercentage !== null
                                ? `${t.spreadPercentage.toFixed(3)}%`
                                : "—"}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              )}
            </div>
          );
        })}
    </div>
  );
}
