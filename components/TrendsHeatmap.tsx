"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { CountryTrend } from "@/lib/types";

const EXCHANGE_COLORS: Record<string, string> = {
  Bitvavo: "#0069FF",
  Kraken: "#7B61FF",
  Coinbase: "#0052FF",
  Bitstamp: "#00C805",
};

interface TrendsHeatmapProps {
  countries: CountryTrend[];
  keywords: string[];
}

export default function TrendsHeatmap({
  countries,
  keywords,
}: TrendsHeatmapProps) {
  const data = countries.map((c) => ({
    country: c.geoName,
    ...c.averages,
  }));

  return (
    <div className="rounded-xl bg-gray-900 p-6 ring-1 ring-gray-800">
      <h2 className="mb-4 text-lg font-semibold text-gray-100">
        Average Search Interest by Country
      </h2>
      <ResponsiveContainer width="100%" height={320}>
        <BarChart data={data} barCategoryGap="20%">
          <XAxis
            dataKey="country"
            tick={{ fill: "#9ca3af", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fill: "#9ca3af", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
            label={{
              value: "Interest (0–100)",
              angle: -90,
              position: "insideLeft",
              fill: "#6b7280",
              fontSize: 11,
            }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1f2937",
              border: "1px solid #374151",
              borderRadius: "0.5rem",
            }}
            labelStyle={{ color: "#f3f4f6" }}
            itemStyle={{ color: "#d1d5db" }}
          />
          <Legend
            wrapperStyle={{ fontSize: 12, color: "#9ca3af" }}
          />
          {keywords.map((kw) => (
            <Bar
              key={kw}
              dataKey={kw}
              fill={EXCHANGE_COLORS[kw] ?? "#6b7280"}
              fillOpacity={kw === "Bitvavo" ? 1 : 0.65}
              radius={[4, 4, 0, 0]}
            />
          ))}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
