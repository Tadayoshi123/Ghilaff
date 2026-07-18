import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { DeliveryType } from "@prisma/client";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const wilaya = Number(searchParams.get("wilaya"));
  const type = (searchParams.get("type") || "home") as DeliveryType;

  if (!wilaya || Number.isNaN(wilaya)) {
    return NextResponse.json({ error: "wilaya requis" }, { status: 400 });
  }

  const rate = await prisma.shippingRate.findUnique({
    where: { wilayaCode_type: { wilayaCode: wilaya, type } },
  });

  return NextResponse.json({
    price: rate?.price ?? 0,
    wilayaName: rate?.wilayaName,
    type,
  });
}
