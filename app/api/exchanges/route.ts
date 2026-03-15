import { NextResponse } from "next/server";
import { exchanges } from "@/config/exchanges";
import { fetchAllVolumes } from "@/lib/metrics/volume";

export const revalidate = 300; // 5-minute cache

export async function GET() {
  const data = await fetchAllVolumes(exchanges);

  return NextResponse.json({
    data,
    fetchedAt: new Date().toISOString(),
  });
}
