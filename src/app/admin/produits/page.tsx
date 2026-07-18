import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminProductsView } from "@/components/admin/products-view";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const products = await prisma.product.findMany({
    include: {
      category: true,
      variants: true,
    },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <AdminProductsView
      products={products.map((p) => ({
        id: p.id,
        name: p.name,
        nameAr: p.nameAr,
        nameEn: p.nameEn,
        active: p.active,
        categoryName: p.category?.name,
        categoryNameAr: p.category?.nameAr,
        categoryNameEn: p.category?.nameEn,
        variants: p.variants,
      }))}
    />
  );
}
