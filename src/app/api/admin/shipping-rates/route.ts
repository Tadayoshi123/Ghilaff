import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const rates = await prisma.shippingRate.findMany({
    orderBy: [{ wilayaCode: "asc" }, { type: "asc" }],
  });
  return NextResponse.json({ rates });
}

const patchSchema = z.object({
  id: z.string(),
  price: z.number().int().min(0),
});

export async function PATCH(request: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const body = await request.json();
  const parsed = patchSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Données invalides" }, { status: 400 });
  }

  await prisma.shippingRate.update({
    where: { id: parsed.data.id },
    data: { price: parsed.data.price },
  });

  return NextResponse.json({ ok: true });
}
