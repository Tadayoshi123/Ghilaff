"use client";

import { useEffect, useMemo, useState } from "react";
import { useI18n } from "@/components/i18n-provider";

type Rate = {
  id: string;
  wilayaCode: number;
  wilayaName: string;
  type: "home" | "stopdesk";
  price: number;
};

export default function ShippingRatesAdmin() {
  const { t } = useI18n();
  const a = t.admin;
  const [rates, setRates] = useState<Rate[]>([]);
  const [q, setQ] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/admin/shipping-rates");
    const data = await res.json();
    setRates(data.rates ?? []);
    setLoading(false);
  }

  useEffect(() => {
    void load();
  }, []);

  const grouped = useMemo(() => {
    const map = new Map<
      number,
      { wilayaName: string; home?: Rate; stopdesk?: Rate }
    >();
    for (const r of rates) {
      const g = map.get(r.wilayaCode) ?? { wilayaName: r.wilayaName };
      if (r.type === "home") g.home = r;
      else g.stopdesk = r;
      map.set(r.wilayaCode, g);
    }
    return Array.from(map.entries())
      .sort((a, b) => a[0] - b[0])
      .filter(([code, g]) =>
        q
          ? g.wilayaName.toLowerCase().includes(q.toLowerCase()) ||
            String(code).includes(q)
          : true
      );
  }, [rates, q]);

  async function saveRate(id: string, price: number) {
    setMessage("");
    const res = await fetch("/api/admin/shipping-rates", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, price }),
    });
    if (!res.ok) {
      const data = await res.json();
      setMessage(data.error || a.error);
      return;
    }
    setMessage(a.saved);
    void load();
  }

  if (loading) {
    return <p className="text-[var(--muted)]">{a.loadingRates}</p>;
  }

  return (
    <div>
      <h1 className="font-display text-3xl">{a.shippingTitle}</h1>
      <p className="mt-1 text-[var(--muted)]">{a.shippingHint}</p>
      <input
        className="input mt-4 max-w-sm"
        placeholder={a.filterWilaya}
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      {message && <p className="mt-2 text-sm text-[var(--muted)]">{message}</p>}

      <div className="card-panel mt-6 overflow-x-auto p-0">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-[var(--border)] bg-[var(--sand)]/50">
            <tr>
              <th className="px-4 py-3">{a.wilaya}</th>
              <th className="px-4 py-3">{a.homeCol}</th>
              <th className="px-4 py-3">{a.deskCol}</th>
            </tr>
          </thead>
          <tbody>
            {grouped.map(([code, g]) => (
              <tr
                key={code}
                className="border-b border-[var(--border)] last:border-0"
              >
                <td className="px-4 py-3">
                  {String(code).padStart(2, "0")} — {g.wilayaName}
                </td>
                <td className="px-4 py-3">
                  <RateCell rate={g.home} onSave={saveRate} />
                </td>
                <td className="px-4 py-3">
                  <RateCell rate={g.stopdesk} onSave={saveRate} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function RateCell({
  rate,
  onSave,
}: {
  rate?: Rate;
  onSave: (id: string, price: number) => Promise<void>;
}) {
  const [value, setValue] = useState(rate?.price ?? 0);

  useEffect(() => {
    setValue(rate?.price ?? 0);
  }, [rate?.price]);

  if (!rate) return <span>—</span>;

  return (
    <div className="flex items-center gap-2">
      <input
        type="number"
        className="input w-24"
        value={value}
        onChange={(e) => setValue(Number(e.target.value))}
      />
      <button
        type="button"
        className="btn btn-secondary px-2 py-1 text-xs"
        onClick={() => onSave(rate.id, value)}
      >
        OK
      </button>
    </div>
  );
}
