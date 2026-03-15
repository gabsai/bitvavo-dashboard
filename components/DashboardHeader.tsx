"use client";

import { useEffect, useState } from "react";

interface DashboardHeaderProps {
  fetchedAt: string | null;
  onRefresh: () => void;
  loading: boolean;
}

export default function DashboardHeader({
  fetchedAt,
  onRefresh,
  loading,
}: DashboardHeaderProps) {
  const [countdown, setCountdown] = useState<number | null>(null);

  useEffect(() => {
    if (!fetchedAt) return;

    const updateCountdown = () => {
      const elapsed = Math.floor((Date.now() - new Date(fetchedAt).getTime()) / 1000);
      const remaining = Math.max(0, 300 - elapsed);
      setCountdown(remaining);
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [fetchedAt]);

  const formatCountdown = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-2xl font-bold text-transparent sm:text-3xl">
          Bitvavo Competitive Intelligence
        </h1>
        <div className="mt-1 flex items-center gap-3 text-sm text-gray-500">
          {fetchedAt && (
            <span>
              Updated {new Date(fetchedAt).toLocaleString()}
            </span>
          )}
          {countdown !== null && countdown > 0 && (
            <span className="text-gray-600">
              Next refresh in {formatCountdown(countdown)}
            </span>
          )}
        </div>
      </div>
      <button
        onClick={onRefresh}
        disabled={loading}
        className="h-9 rounded-lg bg-gray-800 px-4 text-sm font-medium text-gray-200 transition-colors hover:bg-gray-700 disabled:opacity-50"
      >
        {loading ? "Refreshing..." : "Refresh"}
      </button>
    </div>
  );
}
