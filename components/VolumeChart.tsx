"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { ExchangeVolumeData } from "@/lib/types";

interface VolumeChartProps {
  data: ExchangeVolumeData[];
}

function formatVolume(value: number): string {
  if (value >= 1000) return `${(value / 1000).toFixed(1)}K`;
  return value.toFixed(0);
}

export default function VolumeChart({ data }: VolumeChartProps) {
  const sorted = [...data].sort((a, b) => b.volumeBtc - a.volumeBtc);

  return (
    <div className="w-full rounded-xl bg-gray-900 p-6">
      <h2 className="mb-4 text-lg font-semibold text-gray-100">
        24h Trading Volume (BTC)
      </h2>
      <ResponsiveContainer width="100%" height={sorted.length * 64 + 20}>
        <BarChart data={sorted} layout="vertical" margin={{ left: 20, right: 30 }}>
          <XAxis
            type="number"
            tickFormatter={formatVolume}
            stroke="#6b7280"
            fontSize={12}
          />
          <YAxis
            type="category"
            dataKey="name"
            width={160}
            stroke="#6b7280"
            fontSize={13}
            tick={{ fill: "#d1d5db" }}
          />
          <Tooltip
            formatter={(value) => [
              `${Number(value).toLocaleString(undefined, { maximumFractionDigits: 0 })} BTC`,
              "Volume",
            ]}
            contentStyle={{
              backgroundColor: "#1f2937",
              border: "1px solid #374151",
              borderRadius: 8,
              color: "#f3f4f6",
            }}
          />
          <Bar dataKey="volumeBtc" radius={[0, 6, 6, 0]} barSize={32}>
            {sorted.map((entry) => (
              <Cell key={entry.id} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
