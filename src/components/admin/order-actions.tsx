"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useI18n } from "@/components/i18n-provider";
import { formatDZD } from "@/lib/utils";

type OrderDetail = {
  id: string;
  reference: string;
  status: string;
  customerName: string;
  phone: string;
  wilayaName: string;
  commune: string;
  address: string;
  deliveryType: string;
  subtotal: number;
  shippingFee: number;
  total: number;
  notes: string | null;
  items: {
    id: string;
    productName: string;
    variantLabel: string;
    quantity: number;
    unitPrice: number;
    lineTotal: number;
  }[];
  shipment: {
    trackingNumber: string | null;
    labelUrl: string | null;
    carrierStatus: string | null;
  } | null;
};

export function OrderActions({ order }: { order: OrderDetail }) {
  const { t, format } = useI18n();
  const a = t.admin;
  const router = useRouter();
  const [status, setStatus] = useState(order.status);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function updateStatus(next: string) {
    setLoading(true);
    setMessage("");
    const res = await fetch(`/api/admin/orders/${order.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: next }),
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      setMessage(data.error || a.error);
      return;
    }
    setStatus(next);
    setMessage(a.statusUpdated);
    router.refresh();
  }

  async function shipAmana() {
    setLoading(true);
    setMessage("");
    const res = await fetch(`/api/admin/orders/${order.id}/ship`, {
      method: "POST",
    });
    const data = await res.json();
    setLoading(false);
    if (!res.ok) {
      setMessage(data.error || a.shipFail);
      return;
    }
    setStatus("shipped");
    setMessage(
      data.trackingNumber
        ? format(a.shippedTracking, { tracking: data.trackingNumber })
        : a.shippedOk
    );
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="card-panel space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="font-mono text-sm text-[var(--muted)]">
              {order.reference}
            </p>
            <h1 className="font-display text-3xl">{order.customerName}</h1>
            <p className="text-sm text-[var(--muted)]">
              {order.phone} · {order.commune}, {order.wilayaName}
            </p>
            <p className="mt-1 text-sm">
              {order.deliveryType === "stopdesk"
                ? a.stopdesk
                : a.homeDelivery}{" "}
              — {order.address}
            </p>
          </div>
          <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 text-sm font-medium text-[var(--accent)]">
            {t.status[status] ?? status}
          </span>
        </div>

        <ul className="space-y-2 border-t border-[var(--border)] pt-3 text-sm">
          {order.items.map((i) => (
            <li key={i.id} className="flex justify-between gap-2">
              <span>
                {i.productName} ({i.variantLabel}) × {i.quantity}
              </span>
              <span>{formatDZD(i.lineTotal)}</span>
            </li>
          ))}
          <li className="flex justify-between text-[var(--muted)]">
            <span>{a.shippingFee}</span>
            <span>{formatDZD(order.shippingFee)}</span>
          </li>
          <li className="flex justify-between text-base font-semibold">
            <span>{a.totalCod}</span>
            <span className="text-[var(--accent)]">
              {formatDZD(order.total)}
            </span>
          </li>
        </ul>

        {order.notes && (
          <p className="rounded-lg bg-[var(--sand)] px-3 py-2 text-sm">
            {a.notes} : {order.notes}
          </p>
        )}

        {order.shipment?.trackingNumber && (
          <div className="rounded-lg border border-[var(--border)] px-3 py-2 text-sm">
            <p>
              {a.carrierTracking} :{" "}
              <strong className="font-mono">
                {order.shipment.trackingNumber}
              </strong>
            </p>
            {order.shipment.carrierStatus && (
              <p className="text-[var(--muted)]">
                {order.shipment.carrierStatus}
              </p>
            )}
            {order.shipment.labelUrl && (
              <a
                href={order.shipment.labelUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-1 inline-block text-[var(--accent)] hover:underline"
              >
                {a.downloadLabel}
              </a>
            )}
          </div>
        )}
      </div>

      <div className="card-panel space-y-3">
        <h2 className="font-display text-xl">{a.actions}</h2>
        <div className="flex flex-wrap gap-2">
          {status === "pending" && (
            <button
              type="button"
              className="btn btn-primary"
              disabled={loading}
              onClick={() => updateStatus("confirmed")}
            >
              {a.confirm}
            </button>
          )}
          {(status === "confirmed" || status === "pending") && (
            <button
              type="button"
              className="btn btn-primary"
              disabled={loading}
              onClick={shipAmana}
            >
              {a.shipAmana}
            </button>
          )}
          {status === "shipped" && (
            <button
              type="button"
              className="btn btn-primary"
              disabled={loading}
              onClick={() => updateStatus("delivered")}
            >
              {a.markDelivered}
            </button>
          )}
          {!["cancelled", "delivered", "returned"].includes(status) && (
            <button
              type="button"
              className="btn btn-danger"
              disabled={loading}
              onClick={() => updateStatus("cancelled")}
            >
              {a.cancel}
            </button>
          )}
        </div>
        {message && <p className="text-sm text-[var(--muted)]">{message}</p>}
      </div>
    </div>
  );
}
