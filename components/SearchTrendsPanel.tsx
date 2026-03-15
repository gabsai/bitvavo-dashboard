"use client";

import { useCallback, useEffect, useState } from "react";
import { SearchTrendsResponse } from "@/lib/types";
import TrendsHeatmap from "@/components/TrendsHeatmap";
import TrendsLineChart from "@/components/TrendsLineChart";
import SkeletonChart from "@/components/SkeletonChart";

export default function SearchTrendsPanel() {
  const [data, setData] = useState<SearchTrendsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedCountry, setSelectedCountry] = useState("ALL");

  const fetchTrends = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/search-trends");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json: SearchTrendsResponse = await res.json();
      setData(json);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to fetch search trends"
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTrends();
  }, [fetchTrends]);

  if (loading && !data) {
    return (
      <div className="space-y-6">
        <SkeletonChart />
        <SkeletonChart />
      </div>
    );
  }

  if (error && !data) {
    return (
      <div className="rounded-lg bg-red-900/30 p-4 text-red-300">{error}</div>
    );
  }

  if (!data) return null;

  const filteredCountries =
    selectedCountry === "ALL"
      ? data.countries
      : data.countries.filter((c) => c.geo === selectedCountry);

  const lineChartCountry =
    selectedCountry === "ALL"
      ? data.countries[0]
      : data.countries.find((c) => c.geo === selectedCountry);

  return (
    <div className="space-y-6">
      {/* Country Filter */}
      <div className="flex items-center gap-3">
        <label
          htmlFor="country-filter"
          className="text-sm font-medium text-gray-400"
        >
          Country
        </label>
        <select
          id="country-filter"
          value={selectedCountry}
          onChange={(e) => setSelectedCountry(e.target.value)}
          className="rounded-lg border border-gray-700 bg-gray-800 px-3 py-1.5 text-sm text-gray-200 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
        >
          <option value="ALL">All Countries</option>
          {data.countries.map((c) => (
            <option key={c.geo} value={c.geo}>
              {c.geoName}
            </option>
          ))}
        </select>
      </div>

      {/* Heatmap — grouped bar chart */}
      <TrendsHeatmap countries={filteredCountries} keywords={data.keywords} />

      {/* Line Chart — time series for selected country */}
      {lineChartCountry && (
        <TrendsLineChart country={lineChartCountry} keywords={data.keywords} />
      )}
    </div>
  );
}
