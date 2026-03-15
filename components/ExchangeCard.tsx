"use client";

import { ExchangeVolumeData } from "@/lib/types";

interface ExchangeCardProps {
  exchange: ExchangeVolumeData;
  highlight?: boolean;
}

export default function ExchangeCard({ exchange, highlight }: ExchangeCardProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-xl bg-gray-900 p-5 transition-shadow ${
        highlight
          ? "ring-2 ring-blue-500/50 shadow-lg shadow-blue-500/10"
          : "ring-1 ring-gray-800 hover:ring-gray-700"
      }`}
    >
      {/* Gradient accent at top */}
      <div
        className="absolute inset-x-0 top-0 h-0.5"
        style={{
          background: `linear-gradient(90deg, ${exchange.color}, ${exchange.color}80)`,
        }}
      />

      <div className="mb-3 flex items-center gap-2.5">
        {exchange.image && (
          <img
            src={exchange.image}
            alt=""
            className="h-6 w-6 rounded-full ring-1 ring-gray-700"
          />
        )}
        <div
          className="h-3 w-3 rounded-full"
          style={{ backgroundColor: exchange.color }}
        />
        <h3 className="text-base font-semibold text-gray-100">
          {exchange.name}
        </h3>
        {exchange.yearEstablished && (
          <span className="ml-auto text-xs text-gray-500">
            Est. {exchange.yearEstablished}
          </span>
        )}
      </div>

      <dl className="grid grid-cols-2 gap-3 text-sm">
        <div>
          <dt className="text-gray-500">24h Volume</dt>
          <dd className="font-medium text-gray-200">
            {exchange.volumeBtc.toLocaleString(undefined, {
              maximumFractionDigits: 0,
            })}{" "}
            BTC
          </dd>
        </div>
        <div>
          <dt className="text-gray-500">Trust Score</dt>
          <dd className="font-medium text-gray-200">
            {exchange.trustScore !== null ? `${exchange.trustScore}/10` : "N/A"}
          </dd>
        </div>
        <div>
          <dt className="text-gray-500">Trust Rank</dt>
          <dd className="font-medium text-gray-200">
            {exchange.trustRank !== null ? `#${exchange.trustRank}` : "N/A"}
          </dd>
        </div>
        <div>
          <dt className="text-gray-500">Country</dt>
          <dd className="font-medium text-gray-200">
            {exchange.country ?? "N/A"}
          </dd>
        </div>
        {exchange.coins !== null && (
          <div>
            <dt className="text-gray-500">Coins</dt>
            <dd className="font-medium text-gray-200">{exchange.coins}</dd>
          </div>
        )}
        {exchange.pairs !== null && (
          <div>
            <dt className="text-gray-500">Pairs</dt>
            <dd className="font-medium text-gray-200">{exchange.pairs}</dd>
          </div>
        )}
      </dl>
    </div>
  );
}
