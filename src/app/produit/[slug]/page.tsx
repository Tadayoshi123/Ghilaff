import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { ProductPurchase } from "@/components/product-purchase";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      category: true,
      variants: { where: { active: true }, orderBy: { price: "asc" } },
    },
  });

  if (!product || !product.active) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <ProductPurchase
        product={{
          id: product.id,
          name: product.name,
          nameAr: product.nameAr,
          nameEn: product.nameEn,
          description: product.description,
          descriptionAr: product.descriptionAr,
          descriptionEn: product.descriptionEn,
          images: product.images,
          categoryName: product.category?.name,
          categoryNameAr: product.category?.nameAr,
          categoryNameEn: product.category?.nameEn,
        }}
        variants={product.variants}
      />
    </div>
  );
}
