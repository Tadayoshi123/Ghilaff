import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { AdminClientsView } from "@/components/admin/clients-view";

export const dynamic = "force-dynamic";

export default async function AdminClientsPage() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const customers = await prisma.customer.findMany({
    include: {
      orders: {
        select: { id: true, total: true, status: true, createdAt: true },
        orderBy: { createdAt: "desc" },
      },
    },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <AdminClientsView
      clients={customers.map((c) => {
        const spent = c.orders
          .filter((o) => o.status !== "cancelled")
          .reduce((s, o) => s + o.total, 0);
        return {
          id: c.id,
          name: c.name,
          phone: c.phone,
          commune: c.commune,
          wilayaName: c.wilayaName,
          orderCount: c.orders.length,
          spent,
          lastOrderId: c.orders[0]?.id,
          lastOrderDate: c.orders[0]
            ? new Date(c.orders[0].createdAt).toLocaleDateString("fr-DZ")
            : undefined,
        };
      })}
    />
  );
}
