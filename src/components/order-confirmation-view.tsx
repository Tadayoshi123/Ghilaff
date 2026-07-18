"use client";

import Link from "next/link";
import { useI18n } from "@/components/i18n-provider";
import { formatDZD } from "@/lib/utils";

type OrderView = {
  reference: string;
  status: string;
  customerName: string;
  phone: string;
  wilayaName: string;
  shippingFee: number;
  total: number;
  items: {
    id: string;
    productName: string;
    variantLabel: string;
    quantity: number;
    lineTotal: number;
  }[];
};

export function OrderConfirmationView({ order }: { order: OrderView }) {
  const { t, format } = useI18n();

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <div className="card text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-[var(--beige-soft)]">
          {t.order.recorded}
        </p>
        <h1 className="font-display mt-2 text-3xl text-[var(--beige)]">
          {format(t.order.thanks, { name: order.customerName })}
        </h1>
        <p className="mt-3 text-[var(--beige-muted)]">{t.order.received}</p>
        <p className="mt-6 rounded-xl bg-[var(--brand-deep)] px-4 py-3 font-mono text-lg font-semibold text-[var(--beige)]">
          {order.reference}
        </p>
        <p className="mt-4 text-sm text-[var(--beige-muted)]">
          {t.order.status} :{" "}
          <strong className="text-[var(--beige)]">
            {t.status[order.status] ?? order.status}
          </strong>
        </p>
        <p className="mt-1 text-lg font-semibold text-[var(--beige-soft)]">
          {t.order.totalCod} : {formatDZD(order.total)}
        </p>
        <ul className="mt-6 space-y-2 border-t border-[var(--beige)]/25 pt-4 text-left text-sm text-[var(--beige)]">
          {order.items.map((i) => (
            <li key={i.id} className="flex justify-between gap-2">
              <span>
                {i.productName} ({i.variantLabel}) × {i.quantity}
              </span>
              <span>{formatDZD(i.lineTotal)}</span>
            </li>
          ))}
          <li className="flex justify-between text-[var(--beige-muted)]">
            <span>
              {format(t.order.shipping, { wilaya: order.wilayaName })}
            </span>
            <span>{formatDZD(order.shippingFee)}</span>
          </li>
        </ul>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href={`/suivi?reference=${order.reference}&phone=${order.phone}`}
            className="btn btn-secondary"
          >
            {t.order.track}
          </Link>
          <Link
            href="/catalogue"
            className="btn border border-[var(--beige)]/40 bg-transparent text-[var(--beige)] hover:bg-white/10"
          >
            {t.order.continue}
          </Link>
        </div>
      </div>
    </div>
  );
}
