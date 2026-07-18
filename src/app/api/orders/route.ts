import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import {
  formatVariantLabel,
  generateOrderReference,
  isValidAlgerianPhone,
  normalizeAlgerianPhone,
  parseAttributes,
} from "@/lib/utils";
import { findCommune, getWilayaByCode } from "@/lib/geo/algeria";

const schema = z.object({
  customerName: z.string().min(2).max(120),
  phone: z.string().min(9).max(20),
  wilayaCode: z.number().int().min(1).max(69),
  commune: z.string().min(2),
  address: z.string().min(3),
  deliveryType: z.enum(["home", "stopdesk"]),
  notes: z.string().max(500).optional(),
  items: z
    .array(
      z.object({
        variantId: z.string().min(1),
        quantity: z.number().int().min(1).max(99),
      })
    )
    .min(1),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Données invalides", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;
    if (!isValidAlgerianPhone(data.phone)) {
      return NextResponse.json(
        { error: "Numéro de téléphone algérien invalide" },
        { status: 400 }
      );
    }

    const wilaya = getWilayaByCode(data.wilayaCode);
    if (!wilaya) {
      return NextResponse.json({ error: "Wilaya inconnue" }, { status: 400 });
    }

    const commune = findCommune(data.wilayaCode, data.commune);
    if (!commune) {
      return NextResponse.json(
        { error: "Commune introuvable pour cette wilaya" },
        { status: 400 }
      );
    }

    const phone = normalizeAlgerianPhone(data.phone);

    const rate = await prisma.shippingRate.findUnique({
      where: {
        wilayaCode_type: {
          wilayaCode: data.wilayaCode,
          type: data.deliveryType,
        },
      },
    });
    const shippingFee = rate?.price ?? 0;

    const variantIds = data.items.map((i) => i.variantId);
    const variants = await prisma.productVariant.findMany({
      where: { id: { in: variantIds }, active: true },
      include: { product: true },
    });

    if (variants.length !== variantIds.length) {
      return NextResponse.json(
        { error: "Un ou plusieurs produits sont indisponibles" },
        { status: 400 }
      );
    }

    const qtyMap = new Map(data.items.map((i) => [i.variantId, i.quantity]));
    let subtotal = 0;
    const lineItems: {
      variantId: string;
      productName: string;
      variantLabel: string;
      unitPrice: number;
      quantity: number;
      lineTotal: number;
    }[] = [];

    for (const v of variants) {
      if (!v.product.active) {
        return NextResponse.json(
          { error: `Produit inactif: ${v.product.name}` },
          { status: 400 }
        );
      }
      const qty = qtyMap.get(v.id)!;
      if (v.stock < qty) {
        return NextResponse.json(
          { error: `Stock insuffisant pour ${v.product.name}` },
          { status: 400 }
        );
      }
      const lineTotal = v.price * qty;
      subtotal += lineTotal;
      lineItems.push({
        variantId: v.id,
        productName: v.product.name,
        variantLabel: formatVariantLabel(parseAttributes(v.attributes)),
        unitPrice: v.price,
        quantity: qty,
        lineTotal,
      });
    }

    const total = subtotal + shippingFee;
    const reference = generateOrderReference();

    const order = await prisma.$transaction(async (tx) => {
      for (const line of lineItems) {
        const updated = await tx.productVariant.updateMany({
          where: { id: line.variantId, stock: { gte: line.quantity } },
          data: { stock: { decrement: line.quantity } },
        });
        if (updated.count === 0) {
          throw new Error(`Stock insuffisant (${line.productName})`);
        }
      }

      let customer = await tx.customer.findFirst({
        where: { phone },
      });
      if (customer) {
        customer = await tx.customer.update({
          where: { id: customer.id },
          data: {
            name: data.customerName,
            wilayaCode: data.wilayaCode,
            wilayaName: wilaya.name_fr,
            commune: commune.name_fr,
            address: data.address,
          },
        });
      } else {
        customer = await tx.customer.create({
          data: {
            name: data.customerName,
            phone,
            wilayaCode: data.wilayaCode,
            wilayaName: wilaya.name_fr,
            commune: commune.name_fr,
            address: data.address,
          },
        });
      }

      return tx.order.create({
        data: {
          reference,
          status: "pending",
          customerId: customer.id,
          subtotal,
          shippingFee,
          total,
          deliveryType: data.deliveryType,
          wilayaCode: data.wilayaCode,
          wilayaName: wilaya.name_fr,
          commune: commune.name_fr,
          address: data.address,
          phone,
          customerName: data.customerName,
          notes: data.notes,
          items: { create: lineItems },
        },
      });
    });

    return NextResponse.json({
      reference: order.reference,
      phone: order.phone,
      total: order.total,
    });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      {
        error:
          err instanceof Error ? err.message : "Erreur création commande",
      },
      { status: 500 }
    );
  }
}
