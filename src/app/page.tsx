import { prisma } from "@/lib/prisma";
import { ProductCard } from "@/components/product-card";
import {
  HomeEmptyProducts,
  HomeFeatures,
  HomeHero,
  HomeNewArrivalsHeader,
} from "@/components/home-sections";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const products = await prisma.product.findMany({
    where: { active: true },
    include: {
      category: true,
      variants: { where: { active: true }, orderBy: { price: "asc" } },
    },
    take: 6,
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <HomeHero />
      <HomeFeatures />

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <HomeNewArrivalsHeader hasLink={products.length > 0} />
        {products.length === 0 ? (
          <HomeEmptyProducts />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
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
        )}
      </section>
    </div>
  );
}
