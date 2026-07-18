import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/product-card";
import { CatalogueChrome } from "@/components/catalogue-chrome";

export const dynamic = "force-dynamic";

type Props = {
  searchParams: Promise<{ q?: string; categorie?: string }>;
};

export default async function CataloguePage({ searchParams }: Props) {
  const { q, categorie } = await searchParams;

  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
  });

  const products = await prisma.product.findMany({
    where: {
      active: true,
      ...(categorie ? { category: { slug: categorie } } : {}),
      ...(q
        ? {
            OR: [
              { name: { contains: q } },
              { nameAr: { contains: q } },
              { nameEn: { contains: q } },
              { description: { contains: q } },
              { descriptionAr: { contains: q } },
              { descriptionEn: { contains: q } },
            ],
          }
        : {}),
    },
    include: {
      category: true,
      variants: { where: { active: true }, orderBy: { price: "asc" } },
    },
    orderBy: { name: "asc" },
  });

  return (
    <CatalogueChrome
      count={products.length}
      q={q}
      categorie={categorie}
      categories={categories}
    >
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            slug={p.slug}
            name={p.name}
            nameAr={p.nameAr}
            nameEn={p.nameEn}
            images={p.images}
            categoryName={p.category?.name}
            categoryNameAr={p.category?.nameAr}
            categoryNameEn={p.category?.nameEn}
            priceFrom={p.variants[0]?.price ?? 0}
          />
        ))}
      </div>
    </CatalogueChrome>
  );
}
