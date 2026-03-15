"use client";

import { useState } from "react";
import { ExchangeVolumeData } from "@/lib/types";

type SortKey = "name" | "volumeBtc" | "coins" | "pairs" | "trustScore" | "trustRank" | "yearEstablished" | "country";

interface ComparisonTableProps {
  data: ExchangeVolumeData[];
}

const columns: { key: SortKey; label: string; align?: "right" }[] = [
  { key: "name", label: "Exchange" },
  { key: "volumeBtc", label: "24h Volume (BTC)", align: "right" },
  { key: "coins", label: "Coins", align: "right" },
  { key: "pairs", label: "Pairs", align: "right" },
  { key: "trustScore", label: "Trust Score", align: "right" },
  { key: "trustRank", label: "Rank", align: "right" },
  { key: "yearEstablished", label: "Year", align: "right" },
  { key: "country", label: "Country" },
];

function getValue(item: ExchangeVolumeData, key: SortKey): string | number {
  const v = item[key];
  if (v === null || v === undefined) return "";
  return v;
}

export default function ComparisonTable({ data }: ComparisonTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>("volumeBtc");
  const [sortAsc, setSortAsc] = useState(false);

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortAsc(!sortAsc);
    } else {
      setSortKey(key);
      setSortAsc(key === "name" || key === "country");
    }
  };

  const sorted = [...data].sort((a, b) => {
    const aVal = getValue(a, sortKey);
    const bVal = getValue(b, sortKey);
    if (aVal === "" && bVal === "") return 0;
    if (aVal === "") return 1;
    if (bVal === "") return -1;
    const cmp = typeof aVal === "number" && typeof bVal === "number"
      ? aVal - bVal
      : String(aVal).localeCompare(String(bVal));
    return sortAsc ? cmp : -cmp;
  });

  return (
    <div className="w-full overflow-x-auto rounded-xl bg-gray-900 ring-1 ring-gray-800">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-800">
            {columns.map((col) => (
              <th
                key={col.key}
                onClick={() => handleSort(col.key)}
                className={`cursor-pointer px-4 py-3 font-medium text-gray-400 transition-colors hover:text-gray-200 ${
                  col.align === "right" ? "text-right" : "text-left"
                } ${sortKey === col.key ? "text-blue-400" : ""}`}
              >
                {col.label}
                {sortKey === col.key && (
                  <span className="ml-1">{sortAsc ? "\u2191" : "\u2193"}</span>
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((exchange) => {
            const isBitvavo = exchange.id === "bitvavo";
            return (
              <tr
                key={exchange.id}
                className={`border-b border-gray-800/50 transition-colors ${
                  isBitvavo
                    ? "bg-blue-950/30"
                    : "hover:bg-gray-800/50"
                }`}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    {exchange.image && (
                      <img
                        src={exchange.image}
                        alt=""
                        className="h-5 w-5 rounded-full"
                      />
                    )}
                    <div
                      className="h-2.5 w-2.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: exchange.color }}
                    />
                    <span className={`font-medium ${isBitvavo ? "text-blue-300" : "text-gray-200"}`}>
                      {exchange.name}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-right font-mono text-gray-200">
                  {exchange.volumeBtc.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </td>
                <td className="px-4 py-3 text-right text-gray-300">
                  {exchange.coins ?? "—"}
                </td>
                <td className="px-4 py-3 text-right text-gray-300">
                  {exchange.pairs ?? "—"}
                </td>
                <td className="px-4 py-3 text-right text-gray-300">
                  {exchange.trustScore !== null ? `${exchange.trustScore}/10` : "—"}
                </td>
                <td className="px-4 py-3 text-right text-gray-300">
                  {exchange.trustRank !== null ? `#${exchange.trustRank}` : "—"}
                </td>
                <td className="px-4 py-3 text-right text-gray-300">
                  {exchange.yearEstablished ?? "—"}
                </td>
                <td className="px-4 py-3 text-gray-300">
                  {exchange.country ?? "—"}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
