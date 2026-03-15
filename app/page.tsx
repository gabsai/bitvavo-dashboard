"use client";

import { useCallback, useEffect, useState } from "react";
import { DashboardResponse } from "@/lib/types";
import DashboardHeader from "@/components/DashboardHeader";
import GlobalMarketBar from "@/components/GlobalMarketBar";
import InsightsPanel from "@/components/InsightsPanel";
import VolumeChart from "@/components/VolumeChart";
import ComparisonTable from "@/components/ComparisonTable";
import ExchangeCard from "@/components/ExchangeCard";
import TabNav from "@/components/TabNav";
import TopPairsTable from "@/components/TopPairsTable";
import PairOverlap from "@/components/PairOverlap";
import TrustRadarChart from "@/components/TrustRadarChart";
import MetricsBarChart from "@/components/MetricsBarChart";
import SearchTrendsPanel from "@/components/SearchTrendsPanel";
import ErrorBoundary from "@/components/ErrorBoundary";
import SkeletonCard from "@/components/SkeletonCard";
import SkeletonChart from "@/components/SkeletonChart";
import Footer from "@/components/Footer";

const TABS = ["Overview", "Trading Pairs", "Comparison", "Search Trends"];

export default function Home() {
  const [response, setResponse] = useState<DashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("Overview");

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/dashboard");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json: DashboardResponse = await res.json();
      setResponse(json);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to fetch data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const exchanges = response?.exchanges ?? [];
  const global = response?.global ?? null;

  return (
    <div className="min-h-screen bg-gray-950 px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-6">
        <DashboardHeader
          fetchedAt={response?.fetchedAt ?? null}
          onRefresh={fetchData}
          loading={loading}
        />

        {/* Global Market Bar */}
        {global && (
          <ErrorBoundary fallbackLabel="Failed to load market data">
            <GlobalMarketBar data={global} />
          </ErrorBoundary>
        )}

        {/* Loading State */}
        {loading && !response && (
          <div className="space-y-6">
            <SkeletonChart />
            <div className="grid gap-4 sm:grid-cols-2">
              {[...Array(4)].map((_, i) => (
                <SkeletonCard key={i} />
              ))}
            </div>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="rounded-lg bg-red-900/30 p-4 text-red-300">
            {error}
          </div>
        )}

        {response && (
          <>
            {/* Insights */}
            <ErrorBoundary fallbackLabel="Failed to generate insights">
              <InsightsPanel exchanges={exchanges} global={global} />
            </ErrorBoundary>

            {/* Tabs */}
            <TabNav tabs={TABS} activeTab={activeTab} onTabChange={setActiveTab} />

            {/* Overview Tab */}
            {activeTab === "Overview" && (
              <div className="space-y-6">
                <ErrorBoundary fallbackLabel="Failed to load volume chart">
                  <VolumeChart data={exchanges} />
                </ErrorBoundary>

                <div className="grid gap-6 lg:grid-cols-2">
                  <ErrorBoundary fallbackLabel="Failed to load radar chart">
                    <TrustRadarChart data={exchanges} />
                  </ErrorBoundary>
                  <ErrorBoundary fallbackLabel="Failed to load metrics chart">
                    <MetricsBarChart data={exchanges} />
                  </ErrorBoundary>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {exchanges
                    .sort((a, b) => b.volumeBtc - a.volumeBtc)
                    .map((exchange) => (
                      <ExchangeCard
                        key={exchange.id}
                        exchange={exchange}
                        highlight={exchange.id === "bitvavo"}
                      />
                    ))}
                </div>
              </div>
            )}

            {/* Trading Pairs Tab */}
            {activeTab === "Trading Pairs" && (
              <div className="space-y-6">
                <ErrorBoundary fallbackLabel="Failed to load pair overlap">
                  <PairOverlap exchanges={exchanges} />
                </ErrorBoundary>
                <ErrorBoundary fallbackLabel="Failed to load trading pairs">
                  <TopPairsTable exchanges={exchanges} />
                </ErrorBoundary>
              </div>
            )}

            {/* Comparison Tab */}
            {activeTab === "Comparison" && (
              <div className="space-y-6">
                <ErrorBoundary fallbackLabel="Failed to load comparison table">
                  <ComparisonTable data={exchanges} />
                </ErrorBoundary>
              </div>
            )}

            {/* Search Trends Tab */}
            {activeTab === "Search Trends" && (
              <ErrorBoundary fallbackLabel="Failed to load search trends">
                <SearchTrendsPanel />
              </ErrorBoundary>
            )}
          </>
        )}

        <Footer fetchedAt={response?.fetchedAt ?? null} />
      </div>
    </div>
  );
}
