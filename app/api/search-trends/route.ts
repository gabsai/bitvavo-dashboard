import { NextResponse } from "next/server";
import { fetchSearchTrends } from "@/lib/metrics/trends";

export const revalidate = 3600;

export async function GET() {
  const data = await fetchSearchTrends();
  return NextResponse.json(data);
}
