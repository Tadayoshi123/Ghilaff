import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import type { OrderStatus } from "@prisma/client";
import { AdminOrdersView } from "@/components/admin/orders-view";

export const dynamic = "force-dynamic";

type Props = { searchParams: Promise<{ status?: string }> };

export default async function AdminOrdersPage({ searchParams }: Props) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  const { status } = await searchParams;
  const orders = await prisma.order.findMany({
    where: status ? { status: status as OrderStatus } : undefined,
    orderBy: { createdAt: "desc" },
    include: { shipment: true },
  });

  return (
    <AdminOrdersView
      currentStatus={status}
      orders={orders.map((o) => ({
        id: o.id,
        reference: o.reference,
        customerName: o.customerName,
        phone: o.phone,
        wilayaName: o.wilayaName,
        total: o.total,
        status: o.status,
        trackingNumber: o.shipment?.trackingNumber,
      }))}
    />
  );
}
