import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { OrderConfirmationView } from "@/components/order-confirmation-view";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ reference: string }>;
};

export default async function OrderConfirmationPage({ params }: Props) {
  const { reference } = await params;

  const order = await prisma.order.findUnique({
    where: { reference },
    include: { items: true },
  });

  if (!order) notFound();

  return (
    <OrderConfirmationView
      order={{
        reference: order.reference,
        status: order.status,
        customerName: order.customerName,
        phone: order.phone,
        wilayaName: order.wilayaName,
        shippingFee: order.shippingFee,
        total: order.total,
        items: order.items,
      }}
    />
  );
}
