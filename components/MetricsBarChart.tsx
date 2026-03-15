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
import { ExchangeVolumeData } from "@/lib/types";

interface MetricsBarChartProps {
  data: ExchangeVolumeData[];
}

export default function MetricsBarChart({ data }: MetricsBarChartProps) {
  const chartData = [...data]
    .sort((a, b) => b.volumeBtc - a.volumeBtc)
    .map((e) => ({
      name: e.name,
      coins: e.coins ?? 0,
      pairs: e.pairs ?? 0,
      color: e.color,
    }));

  return (
    <div className="rounded-xl bg-gray-900 p-6 ring-1 ring-gray-800">
      <h2 className="mb-4 text-lg font-semibold text-gray-100">
        Coins & Trading Pairs
      </h2>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={chartData} margin={{ left: 10, right: 10 }}>
          <XAxis
            dataKey="name"
            stroke="#6b7280"
            fontSize={12}
            tick={{ fill: "#d1d5db" }}
          />
          <YAxis stroke="#6b7280" fontSize={12} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1f2937",
              border: "1px solid #374151",
              borderRadius: 8,
              color: "#f3f4f6",
            }}
          />
          <Legend wrapperStyle={{ color: "#d1d5db", fontSize: 12 }} />
          <Bar dataKey="coins" name="Coins" fill="#60a5fa" radius={[4, 4, 0, 0]} />
          <Bar dataKey="pairs" name="Pairs" fill="#a78bfa" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
