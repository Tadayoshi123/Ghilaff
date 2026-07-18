"use client";

import Link from "next/link";
import { useI18n } from "@/components/i18n-provider";
import { formatDZD } from "@/lib/utils";

type RecentOrder = {
  id: string;
  reference: string;
  customerName: string;
  total: number;
  status: string;
};

export function AdminDashboardView({
  ordersToday,
  revenueToday,
  pendingCount,
  lowStock,
  recentOrders,
}: {
  ordersToday: number;
  revenueToday: number;
  pendingCount: number;
  lowStock: number;
  recentOrders: RecentOrder[];
}) {
  const { t } = useI18n();
  const a = t.admin;

  const stats = [
    { label: a.ordersToday, value: String(ordersToday) },
    { label: a.revenueToday, value: formatDZD(revenueToday) },
    { label: a.pending, value: String(pendingCount) },
    { label: a.lowStock, value: String(lowStock) },
  ];

  return (
    <div>
      <h1 className="font-display text-3xl">{a.dashboard}</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="card-panel">
            <p className="text-sm text-[var(--muted)]">{s.label}</p>
            <p className="mt-1 text-2xl font-semibold">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-xl">{a.recentOrders}</h2>
          <Link href="/admin/commandes" className="text-sm text-[var(--accent)]">
            {a.seeAll}
          </Link>
        </div>
        <div className="card-panel overflow-x-auto p-0">
          <table className="w-full min-w-[600px] text-left text-sm">
            <thead className="border-b border-[var(--border)] bg-[var(--sand)]/50">
              <tr>
                <th className="px-4 py-3 font-medium">{a.ref}</th>
                <th className="px-4 py-3 font-medium">{a.customer}</th>
                <th className="px-4 py-3 font-medium">{a.total}</th>
                <th className="px-4 py-3 font-medium">{a.status}</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map((o) => (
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
                  <td className="px-4 py-3">{o.customerName}</td>
                  <td className="px-4 py-3">{formatDZD(o.total)}</td>
                  <td className="px-4 py-3">
                    {t.status[o.status] ?? o.status}
                  </td>
                </tr>
              ))}
              {recentOrders.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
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
    </div>
  );
}
