import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { normalizeAlgerianPhone } from "@/lib/utils";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const reference = searchParams.get("reference")?.trim();
  const phoneRaw = searchParams.get("phone")?.trim();

  if (!reference || !phoneRaw) {
    return NextResponse.json(
      { error: "Référence et téléphone requis" },
      { status: 400 }
    );
  }

  const phone = normalizeAlgerianPhone(phoneRaw);
  const order = await prisma.order.findFirst({
    where: { reference, phone },
    include: {
      items: true,
      shipment: true,
    },
  });

  if (!order) {
    return NextResponse.json({ error: "Commande introuvable" }, { status: 404 });
  }

  return NextResponse.json({
    reference: order.reference,
    status: order.status,
    total: order.total,
    subtotal: order.subtotal,
    shippingFee: order.shippingFee,
    customerName: order.customerName,
    wilayaName: order.wilayaName,
    commune: order.commune,
    deliveryType: order.deliveryType,
    createdAt: order.createdAt,
    items: order.items,
    trackingNumber: order.shipment?.trackingNumber ?? null,
    carrierStatus: order.shipment?.carrierStatus ?? null,
  });
}
