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

async function requireAdmin() {
  const session = await auth();
  if (!session?.user) return null;
  return session;
}

export async function POST(request: Request) {
  if (!(await requireAdmin())) {
    return NextResponse.json({ error: "Non autorisé" }, { status: 401 });
  }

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

  let slug = (data.slug || slugify(data.name)).slice(0, 80);
  const existing = await prisma.product.findUnique({ where: { slug } });
  if (existing) slug = `${slug}-${Date.now().toString(36)}`;

  const product = await prisma.product.create({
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
      variants: {
        create: data.variants.map((v) => ({
          sku: v.sku,
          price: v.price,
          stock: v.stock,
          attributes: v.attributes || "{}",
          image: v.image,
          active: v.active,
        })),
      },
    },
  });

  return NextResponse.json({ id: product.id });
}
