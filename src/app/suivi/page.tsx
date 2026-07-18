"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useI18n } from "@/components/i18n-provider";
import { formatDZD } from "@/lib/utils";

type TrackResult = {
  reference: string;
  status: string;
  total: number;
  shippingFee: number;
  customerName: string;
  wilayaName: string;
  commune: string;
  deliveryType: string;
  createdAt: string;
  items: {
    productName: string;
    variantLabel: string;
    quantity: number;
    lineTotal: number;
  }[];
  trackingNumber: string | null;
  carrierStatus: string | null;
};

function TrackForm() {
  const searchParams = useSearchParams();
  const { t } = useI18n();
  const [reference, setReference] = useState(
    searchParams.get("reference") ?? ""
  );
  const [phone, setPhone] = useState(searchParams.get("phone") ?? "");
  const [result, setResult] = useState<TrackResult | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function track(ref = reference, tel = phone) {
    setError("");
    setResult(null);
    if (!ref.trim() || !tel.trim()) {
      setError(t.checkout.errPhone);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(
        `/api/orders/track?reference=${encodeURIComponent(ref.trim())}&phone=${encodeURIComponent(tel.trim())}`
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || t.catalog.empty);
        return;
      }
      setResult(data);
    } catch {
      setError(t.checkout.errNetwork);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (searchParams.get("reference") && searchParams.get("phone")) {
      void track(
        searchParams.get("reference")!,
        searchParams.get("phone")!
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="mx-auto max-w-xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl sm:text-4xl">{t.track.title}</h1>
      <p className="mt-2 text-[var(--muted)]">{t.track.subtitle}</p>

      <form
        className="card mt-6 space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          void track();
        }}
      >
        <div>
          <label className="mb-1 block text-sm font-medium">
            {t.track.reference}
          </label>
          <input
            className="input font-mono"
            value={reference}
            onChange={(e) => setReference(e.target.value)}
            placeholder="DZ-20260715-XXXXX"
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">{t.track.phone}</label>
          <input
            className="input"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="0550123456"
          />
        </div>
        {error && <p className="text-sm text-[var(--beige-soft)]">{error}</p>}
        <button
          type="submit"
          className="btn btn-secondary w-full"
          disabled={loading}
        >
          {loading ? t.track.searching : t.track.submit}
        </button>
      </form>

      {result && (
        <div className="card mt-6 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono font-semibold text-[var(--beige)]">
              {result.reference}
            </p>
            <span className="rounded-full bg-[var(--beige)]/20 px-3 py-1 text-sm font-medium text-[var(--beige)]">
              {t.status[result.status] ?? result.status}
            </span>
          </div>
          <p className="text-sm text-[var(--beige-muted)]">
            {result.customerName} · {result.commune}, {result.wilayaName}
          </p>
          <p className="text-lg font-semibold text-[var(--beige-soft)]">
            {formatDZD(result.total)} COD
          </p>
          {result.trackingNumber && (
            <p className="rounded-lg bg-[var(--brand-deep)] px-3 py-2 text-sm text-[var(--beige)]">
              Amana :{" "}
              <strong className="font-mono">{result.trackingNumber}</strong>
              {result.carrierStatus && (
                <span className="text-[var(--beige-muted)]">
                  {" "}
                  — {result.carrierStatus}
                </span>
              )}
            </p>
          )}
          <ul className="space-y-1 border-t border-[var(--beige)]/25 pt-3 text-sm text-[var(--beige)]">
            {result.items.map((i, idx) => (
              <li key={idx} className="flex justify-between gap-2">
                <span>
                  {i.productName} ({i.variantLabel}) × {i.quantity}
                </span>
                <span>{formatDZD(i.lineTotal)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function SuiviPage() {
  const { t } = useI18n();
  return (
    <Suspense
      fallback={
        <div className="p-10 text-center">{t.track.loading}</div>
      }
    >
      <TrackForm />
    </Suspense>
  );
}
