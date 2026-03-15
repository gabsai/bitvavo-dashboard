"use client";

import { GlobalMarketData } from "@/lib/types";

interface GlobalMarketBarProps {
  data: GlobalMarketData;
}

function formatLargeNumber(n: number): string {
  if (n >= 1e12) return `$${(n / 1e12).toFixed(2)}T`;
  if (n >= 1e9) return `$${(n / 1e9).toFixed(2)}B`;
  if (n >= 1e6) return `$${(n / 1e6).toFixed(2)}M`;
  return `$${n.toLocaleString()}`;
}

export default function GlobalMarketBar({ data }: GlobalMarketBarProps) {
  const changePositive = data.marketCapChangePercent24h >= 0;

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-xl bg-gray-900 px-5 py-3 text-sm ring-1 ring-gray-800">
      <div>
        <span className="text-gray-500">Market Cap </span>
        <span className="font-medium text-gray-200">
          {formatLargeNumber(data.totalMarketCapUsd)}
        </span>
      </div>
      <div>
        <span className="text-gray-500">24h Volume </span>
        <span className="font-medium text-gray-200">
          {formatLargeNumber(data.totalVolumeUsd)}
        </span>
      </div>
      <div>
        <span className="text-gray-500">BTC Dominance </span>
        <span className="font-medium text-gray-200">
          {data.btcDominance.toFixed(1)}%
        </span>
      </div>
      <div>
        <span className="text-gray-500">24h Change </span>
        <span className={`font-medium ${changePositive ? "text-green-400" : "text-red-400"}`}>
          {changePositive ? "+" : ""}
          {data.marketCapChangePercent24h.toFixed(2)}%
        </span>
      </div>
      <div>
        <span className="text-gray-500">Cryptos </span>
        <span className="font-medium text-gray-200">
          {data.activeCryptocurrencies.toLocaleString()}
        </span>
      </div>
      <div>
        <span className="text-gray-500">Markets </span>
        <span className="font-medium text-gray-200">
          {data.markets.toLocaleString()}
        </span>
      </div>
    </div>
  );
}
