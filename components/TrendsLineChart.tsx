"use client";

import {
  LineChart,
  Line,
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

interface TrendsLineChartProps {
  country: CountryTrend;
  keywords: string[];
}

export default function TrendsLineChart({
  country,
  keywords,
}: TrendsLineChartProps) {
  const data = country.timeline.map((point) => ({
    date: point.date,
    ...point.values,
  }));

  if (data.length === 0) {
    return (
      <div className="rounded-xl bg-gray-900 p-6 ring-1 ring-gray-800">
        <h2 className="text-lg font-semibold text-gray-100">
          Search Trend — {country.geoName}
        </h2>
        <p className="mt-4 text-sm text-gray-500">No data available.</p>
      </div>
    );
  }

  return (
    <div className="rounded-xl bg-gray-900 p-6 ring-1 ring-gray-800">
      <h2 className="mb-4 text-lg font-semibold text-gray-100">
        Search Trend — {country.geoName}
      </h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis
            dataKey="date"
            tick={{ fill: "#9ca3af", fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            domain={[0, 100]}
            tick={{ fill: "#9ca3af", fontSize: 12 }}
            axisLine={false}
            tickLine={false}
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
          <Legend wrapperStyle={{ fontSize: 12, color: "#9ca3af" }} />
          {keywords.map((kw) => (
            <Line
              key={kw}
              type="monotone"
              dataKey={kw}
              stroke={EXCHANGE_COLORS[kw] ?? "#6b7280"}
              strokeWidth={kw === "Bitvavo" ? 3 : 1.5}
              strokeOpacity={kw === "Bitvavo" ? 1 : 0.7}
              dot={false}
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
