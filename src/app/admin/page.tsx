import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { AdminDashboardView } from "@/components/admin/dashboard-view";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const startOfDay = new Date();
  startOfDay.setHours(0, 0, 0, 0);

  const [ordersToday, revenueAgg, lowStock, pendingCount, recentOrders] =
    await Promise.all([
      prisma.order.count({ where: { createdAt: { gte: startOfDay } } }),
      prisma.order.aggregate({
        where: {
          createdAt: { gte: startOfDay },
          status: { notIn: ["cancelled"] },
        },
        _sum: { total: true },
      }),
      prisma.productVariant.count({
        where: { stock: { lte: 5 }, active: true },
      }),
      prisma.order.count({ where: { status: "pending" } }),
      prisma.order.findMany({
        take: 8,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          reference: true,
          customerName: true,
          total: true,
          status: true,
        },
      }),
    ]);

  return (
    <AdminDashboardView
      ordersToday={ordersToday}
      revenueToday={revenueAgg._sum.total ?? 0}
      pendingCount={pendingCount}
      lowStock={lowStock}
      recentOrders={recentOrders}
    />
  );
}
