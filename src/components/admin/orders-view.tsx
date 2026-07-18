"use client";

import Link from "next/link";
import { useI18n } from "@/components/i18n-provider";
import { formatDZD } from "@/lib/utils";

type OrderRow = {
  id: string;
  reference: string;
  customerName: string;
  phone: string;
  wilayaName: string;
  total: number;
  status: string;
  trackingNumber?: string | null;
};

export function AdminOrdersView({
  orders,
  currentStatus,
}: {
  orders: OrderRow[];
  currentStatus?: string;
}) {
  const { t } = useI18n();
  const a = t.admin;
  const statuses = [
    "",
    "pending",
    "confirmed",
    "shipped",
    "delivered",
    "cancelled",
    "returned",
  ];

  return (
    <div>
      <h1 className="font-display text-3xl">{a.orders}</h1>
      <div className="mt-4 flex flex-wrap gap-2">
        {statuses.map((s) => (
          <Link
            key={s || "all"}
            href={s ? `/admin/commandes?status=${s}` : "/admin/commandes"}
            className={`rounded-full px-3 py-1 text-sm ${
              (currentStatus || "") === s
                ? "bg-[var(--accent)] text-white"
                : "border border-[var(--border)] bg-[var(--surface)]"
            }`}
          >
            {s ? t.status[s] ?? s : a.all}
          </Link>
        ))}
      </div>

      <div className="card-panel mt-6 overflow-x-auto p-0">
        <table className="w-full min-w-[720px] text-left text-sm">
          <thead className="border-b border-[var(--border)] bg-[var(--sand)]/50">
            <tr>
              <th className="px-4 py-3">{a.ref}</th>
              <th className="px-4 py-3">{a.customer}</th>
              <th className="px-4 py-3">{a.wilaya}</th>
              <th className="px-4 py-3">{a.total}</th>
              <th className="px-4 py-3">{a.status}</th>
              <th className="px-4 py-3">{a.tracking}</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr
                key={o.id}
                className="border-b border-[var(--border)] last:border-0"
              >
                <td className="px-4 py-3">
                  <Link
                    href={`/admin/commandes/${o.id}`}
                    className="font-mono text-[var(--accent)] hover:underline"
                  >
                    {o.reference}
                  </Link>
                </td>
                <td className="px-4 py-3">
                  {o.customerName}
                  <span className="block text-xs text-[var(--muted)]">
                    {o.phone}
                  </span>
                </td>
                <td className="px-4 py-3">{o.wilayaName}</td>
                <td className="px-4 py-3">{formatDZD(o.total)}</td>
                <td className="px-4 py-3">
                  {t.status[o.status] ?? o.status}
                </td>
                <td className="px-4 py-3 font-mono text-xs">
                  {o.trackingNumber || "—"}
                </td>
              </tr>
            ))}
            {orders.length === 0 && (
              <tr>
                <td
                  colSpan={6}
                  className="px-4 py-8 text-center text-[var(--muted)]"
                >
                  {a.noOrders}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
