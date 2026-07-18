import { NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/utils";

const variantSchema = z.object({
  id: z.string().optional(),
  sku: z.string().min(1),
  price: z.number().int().min(0),
  stock: z.number().int().min(0),
  attributes: z.string(),
  image: z.string().nullable().optional(),
  active: z.boolean(),
});

const productSchema = z.object({
  name: z.string().min(2),
  nameAr: z.string().nullable().optional(),
  nameEn: z.string().nullable().optional(),
  slug: z.string().optional(),
  description: z.string().min(2),
  descriptionAr: z.string().nullable().optional(),
  descriptionEn: z.string().nullable().optional(),
  images: z.array(z.string()),
  categoryId: z.string().nullable(),
  active: z.boolean(),
  variants: z.array(variantSchema).min(1),
});

type Params = { params: Promise<{ id: string }> };

export async function PUT(request: Request, { params }: Params) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const { id } = await params;
  const body = await request.json();
  const parsed = productSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Données invalides" }, { status: 400 });
  }

  const data = parsed.data;
  for (const v of data.variants) {
    try {
      JSON.parse(v.attributes || "{}");
    } catch {
      return NextResponse.json(
        { error: `Attributs JSON invalides (${v.sku})` },
        { status: 400 }
      );
    }
  }

  const product = await prisma.product.findUnique({
    where: { id },
    include: { variants: true },
  });
  if (!product) {
    return NextResponse.json({ error: "Introuvable" }, { status: 404 });
  }

  const baseSlug = (data.slug || slugify(data.name)).slice(0, 80);

  await prisma.$transaction(async (tx) => {
    let slug = baseSlug;
    const slugOwner = await tx.product.findUnique({ where: { slug } });
    if (slugOwner && slugOwner.id !== id) {
      slug = `${baseSlug}-${Date.now().toString(36)}`;
    }

    await tx.product.update({
      where: { id },
      data: {
        name: data.name,
        nameAr: data.nameAr,
        nameEn: data.nameEn,
        slug,
        description: data.description,
        descriptionAr: data.descriptionAr,
        descriptionEn: data.descriptionEn,
        images: JSON.stringify(data.images),
        categoryId: data.categoryId,
        active: data.active,
      },
    });

    const incomingIds = data.variants
      .map((v) => v.id)
      .filter((x): x is string => Boolean(x));
    const toDelete = product.variants.filter((v) => !incomingIds.includes(v.id));

    for (const v of toDelete) {
      const used = await tx.orderItem.count({ where: { variantId: v.id } });
      if (used > 0) {
        await tx.productVariant.update({
          where: { id: v.id },
          data: { active: false, stock: 0 },
        });
      } else {
        await tx.productVariant.delete({ where: { id: v.id } });
      }
    }

    for (const v of data.variants) {
      if (v.id) {
        await tx.productVariant.update({
          where: { id: v.id },
          data: {
            sku: v.sku,
            price: v.price,
            stock: v.stock,
            attributes: v.attributes || "{}",
            image: v.image,
            active: v.active,
          },
        });
      } else {
        await tx.productVariant.create({
          data: {
            productId: id,
            sku: v.sku,
            price: v.price,
            stock: v.stock,
            attributes: v.attributes || "{}",
            image: v.image,
            active: v.active,
          },
        });
      }
    }
  });

  return NextResponse.json({ ok: true });
}

export async function DELETE(_request: Request, { params }: Params) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

  const { id } = await params;
  await prisma.product.update({
    where: { id },
    data: { active: false },
  });
  return NextResponse.json({ ok: true });
}
