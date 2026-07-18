import { NextResponse } from "next/server";
import { getWilayas } from "@/lib/geo/algeria";

export async function GET() {
  return NextResponse.json({ wilayas: getWilayas() });
}
