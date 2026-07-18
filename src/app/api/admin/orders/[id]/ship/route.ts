import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { createAmanaParcel, isAmanaConfigured } from "@/lib/shipping/amana";

type Params = { params: Promise<{ id: string }> };

export async function POST(_request: Request, { params }: Params) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const { id } = await params;
  const order = await prisma.order.findUnique({
    where: { id },
    include: { items: true, shipment: true },
  });

  if (!order) {
    return NextResponse.json({ error: "Commande introuvable" }, { status: 404 });
  }

  if (order.shipment?.trackingNumber) {
    return NextResponse.json(
      {
        error: "Colis déjà créé",
        trackingNumber: order.shipment.trackingNumber,
      },
      { status: 400 }
    );
  }

  if (!isAmanaConfigured()) {
    const mockTracking = `DEMO-${order.reference}`;
    const shipment = await prisma.shipment.upsert({
      where: { orderId: order.id },
      create: {
        orderId: order.id,
        trackingNumber: mockTracking,
        carrierStatus: "demo_created",
        labelUrl: null,
        rawResponse: JSON.stringify({
          mode: "demo",
          message: "AMANA_API_TOKEN manquant",
        }),
      },
      update: {
        trackingNumber: mockTracking,
        carrierStatus: "demo_created",
      },
    });

    await prisma.order.update({
      where: { id: order.id },
      data: { status: "shipped" },
    });

    return NextResponse.json({
      trackingNumber: shipment.trackingNumber,
      demo: true,
      warning:
        "Amana non configuré — tracking démo créé. Ajoutez AMANA_API_TOKEN dans .env",
    });
  }

  const productList = order.items
    .map((i) => `${i.productName} (${i.variantLabel}) x${i.quantity}`)
    .join(", ");

  const result = await createAmanaParcel({
    reference: order.reference,
    customerName: order.customerName,
    phone: order.phone,
    address: order.address,
    wilayaCode: order.wilayaCode,
    commune: order.commune,
    amount: order.total,
    productList,
    isStopdesk: order.deliveryType === "stopdesk",
    remark: order.notes ?? undefined,
  });

  if (!result.success) {
    return NextResponse.json(
      { error: result.error || "Échec Amana", raw: result.raw },
      { status: 502 }
    );
  }

  const shipment = await prisma.shipment.upsert({
    where: { orderId: order.id },
    create: {
      orderId: order.id,
      trackingNumber: result.trackingNumber,
      carrierStatus: result.status ?? "created",
      labelUrl: result.labelUrl,
      rawResponse: JSON.stringify(result.raw ?? {}),
    },
    update: {
      trackingNumber: result.trackingNumber,
      carrierStatus: result.status ?? "created",
      labelUrl: result.labelUrl,
      rawResponse: JSON.stringify(result.raw ?? {}),
    },
  });

  await prisma.order.update({
    where: { id: order.id },
    data: { status: "shipped" },
  });

  return NextResponse.json({
    trackingNumber: shipment.trackingNumber,
    labelUrl: shipment.labelUrl,
  });
}
