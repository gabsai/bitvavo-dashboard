"use client";

import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { ExchangeVolumeData } from "@/lib/types";

interface TrustRadarChartProps {
  data: ExchangeVolumeData[];
}

function normalize(value: number | null, max: number): number {
  if (value === null || max === 0) return 0;
  return Math.round((value / max) * 100);
}

export default function TrustRadarChart({ data }: TrustRadarChartProps) {
  const maxVolume = Math.max(...data.map((e) => e.volumeBtc));
  const maxCoins = Math.max(...data.map((e) => e.coins ?? 0));
  const maxPairs = Math.max(...data.map((e) => e.pairs ?? 0));
  const maxTrust = 10;
  const maxRank = Math.max(...data.map((e) => e.trustRank ?? 0));

  const metrics = ["Volume", "Trust Score", "Coins", "Pairs", "Reach"];

  const chartData = metrics.map((metric) => {
    const point: Record<string, string | number> = { metric };
    data.forEach((exchange) => {
      switch (metric) {
        case "Volume":
          point[exchange.name] = normalize(exchange.volumeBtc, maxVolume);
          break;
        case "Trust Score":
          point[exchange.name] = normalize(exchange.trustScore, maxTrust);
          break;
        case "Coins":
          point[exchange.name] = normalize(exchange.coins, maxCoins);
          break;
        case "Pairs":
          point[exchange.name] = normalize(exchange.pairs, maxPairs);
          break;
        case "Reach":
          // Invert rank so lower rank = higher score
          point[exchange.name] = exchange.trustRank !== null && maxRank > 0
            ? normalize(maxRank - exchange.trustRank + 1, maxRank)
            : 0;
          break;
      }
    });
    return point;
  });

  return (
    <div className="rounded-xl bg-gray-900 p-6 ring-1 ring-gray-800">
      <h2 className="mb-4 text-lg font-semibold text-gray-100">
        Exchange Comparison Radar
      </h2>
      <ResponsiveContainer width="100%" height={360}>
        <RadarChart data={chartData}>
          <PolarGrid stroke="#374151" />
          <PolarAngleAxis
            dataKey="metric"
            tick={{ fill: "#9ca3af", fontSize: 12 }}
          />
          <PolarRadiusAxis
            angle={90}
            domain={[0, 100]}
            tick={false}
            axisLine={false}
          />
          {data.map((exchange) => (
            <Radar
              key={exchange.id}
              name={exchange.name}
              dataKey={exchange.name}
              stroke={exchange.color}
              fill={exchange.color}
              fillOpacity={exchange.id === "bitvavo" ? 0.25 : 0.08}
              strokeWidth={exchange.id === "bitvavo" ? 2 : 1}
            />
          ))}
          <Legend
            wrapperStyle={{ color: "#d1d5db", fontSize: 12 }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
