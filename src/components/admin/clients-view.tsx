"use client";

import Link from "next/link";
import { useI18n } from "@/components/i18n-provider";
import { formatDZD } from "@/lib/utils";

type ClientRow = {
  id: string;
  name: string;
  phone: string;
  commune: string;
  wilayaName: string;
  orderCount: number;
  spent: number;
  lastOrderId?: string;
  lastOrderDate?: string;
};

export function AdminClientsView({ clients }: { clients: ClientRow[] }) {
  const { t, format } = useI18n();
  const a = t.admin;

  return (
    <div>
      <h1 className="font-display text-3xl">{a.clientsTitle}</h1>
      <p className="mt-1 text-[var(--muted)]">{a.clientsHint}</p>

      <div className="mt-6 space-y-3">
        {clients.map((c) => (
          <div key={c.id} className="card-panel">
            <div className="flex flex-wrap justify-between gap-2">
              <div>
                <h2 className="font-semibold">{c.name}</h2>
                <p className="text-sm text-[var(--muted)]">
                  {c.phone} · {c.commune}, {c.wilayaName}
                </p>
              </div>
              <div className="text-right text-sm">
                <p>{format(a.ordersCount, { count: c.orderCount })}</p>
                <p className="font-semibold text-[var(--accent)]">
                  {formatDZD(c.spent)}
                </p>
              </div>
            </div>
            {c.lastOrderId && c.lastOrderDate && (
              <p className="mt-2 text-xs text-[var(--muted)]">
                {a.lastOrder} :{" "}
                <Link
                  href={`/admin/commandes/${c.lastOrderId}`}
                  className="text-[var(--accent)] hover:underline"
                >
                  {c.lastOrderDate}
                </Link>
              </p>
            )}
          </div>
        ))}
        {clients.length === 0 && (
          <p className="card-panel text-center text-[var(--muted)]">
            {a.noClients}
          </p>
        )}
      </div>
    </div>
  );
}
