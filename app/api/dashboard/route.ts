import { NextResponse } from "next/server";
import { exchanges } from "@/config/exchanges";
import { fetchAllVolumes } from "@/lib/metrics/volume";
import { fetchGlobalData } from "@/lib/metrics/global";
import { DashboardResponse } from "@/lib/types";

export const revalidate = 300;

export async function GET() {
  const [exchangeData, globalData] = await Promise.all([
    fetchAllVolumes(exchanges),
    fetchGlobalData().catch((err) => {
      console.error("Failed to fetch global data:", err);
      return null;
    }),
  ]);

  const response: DashboardResponse = {
    exchanges: exchangeData,
    global: globalData,
    fetchedAt: new Date().toISOString(),
  };

  return NextResponse.json(response);
}
