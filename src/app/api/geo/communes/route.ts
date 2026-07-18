import { NextResponse } from "next/server";
import { getCommunesByWilaya } from "@/lib/geo/algeria";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const wilaya = Number(searchParams.get("wilaya"));
  if (!wilaya || Number.isNaN(wilaya)) {
    return NextResponse.json({ error: "wilaya requis" }, { status: 400 });
  }
  return NextResponse.json({ communes: getCommunesByWilaya(wilaya) });
}
