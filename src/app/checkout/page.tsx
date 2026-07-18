"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/cart-provider";
import { useI18n } from "@/components/i18n-provider";
import { formatDZD, isValidAlgerianPhone } from "@/lib/utils";

type Wilaya = { code: number; name_fr: string; name_ar?: string };
type Commune = { name_fr: string; name_ar?: string; wilaya_code: number };

export default function CheckoutPage() {
  const { items, subtotal, clear, count } = useCart();
  const { t, format, locale } = useI18n();
  const router = useRouter();

  const [wilayas, setWilayas] = useState<Wilaya[]>([]);
  const [communes, setCommunes] = useState<Commune[]>([]);
  const [shippingFee, setShippingFee] = useState(0);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [wilayaCode, setWilayaCode] = useState("");
  const [commune, setCommune] = useState("");
  const [address, setAddress] = useState("");
  const [deliveryType, setDeliveryType] = useState<"home" | "stopdesk">("home");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/geo/wilayas")
      .then((r) => r.json())
      .then((d) => setWilayas(d.wilayas ?? []))
      .catch(() => setWilayas([]));
  }, []);

  useEffect(() => {
    if (!wilayaCode) {
      setCommunes([]);
      setCommune("");
      return;
    }
    fetch(`/api/geo/communes?wilaya=${wilayaCode}`)
      .then((r) => r.json())
      .then((d) => {
        setCommunes(d.communes ?? []);
        setCommune("");
      })
      .catch(() => setCommunes([]));
  }, [wilayaCode]);

  useEffect(() => {
    if (!wilayaCode) {
      setShippingFee(0);
      return;
    }
    fetch(`/api/shipping/rate?wilaya=${wilayaCode}&type=${deliveryType}`)
      .then((r) => r.json())
      .then((d) => setShippingFee(d.price ?? 0))
      .catch(() => setShippingFee(0));
  }, [wilayaCode, deliveryType]);

  const total = useMemo(() => subtotal + shippingFee, [subtotal, shippingFee]);

  function wilayaLabel(w: Wilaya) {
    if (locale === "ar" && w.name_ar) return w.name_ar;
    return w.name_fr;
  }

  function communeLabel(c: Commune) {
    if (locale === "ar" && c.name_ar) return c.name_ar;
    return c.name_fr;
  }

  if (count === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="font-display text-3xl">{t.checkout.empty}</h1>
        <p className="mt-2 text-[var(--muted)]">{t.checkout.emptyHint}</p>
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!name.trim() || name.trim().length < 2) {
      setError(t.checkout.errName);
      return;
    }
    if (!isValidAlgerianPhone(phone)) {
      setError(t.checkout.errPhone);
      return;
    }
    if (!wilayaCode || !commune) {
      setError(t.checkout.errLocation);
      return;
    }
    if (deliveryType === "home" && address.trim().length < 5) {
      setError(t.checkout.errAddress);
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName: name.trim(),
          phone,
          wilayaCode: Number(wilayaCode),
          commune,
          address:
            deliveryType === "stopdesk"
              ? `Stop-desk — ${commune}`
              : address.trim(),
          deliveryType,
          notes: notes.trim() || undefined,
          items: items.map((i) => ({
            variantId: i.variantId,
            quantity: i.quantity,
          })),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || t.checkout.errNetwork);
        return;
      }
      clear();
      router.push(
        `/commande/${data.reference}?phone=${encodeURIComponent(data.phone)}`
      );
    } catch {
      setError(t.checkout.errNetwork);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl sm:text-4xl">{t.checkout.title}</h1>
      <p className="mt-2 text-[var(--muted)]">{t.checkout.subtitle}</p>

      <form
        onSubmit={onSubmit}
        className="mt-8 grid gap-8 lg:grid-cols-[1.4fr_1fr]"
      >
        <div className="card space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">
              {t.checkout.fullName}
            </label>
            <input
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">
              {t.checkout.phone}
            </label>
            <input
              className="input"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="0550123456"
              required
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium">
                {t.checkout.wilaya}
              </label>
              <select
                className="input"
                value={wilayaCode}
                onChange={(e) => setWilayaCode(e.target.value)}
                required
              >
                <option value="">{t.checkout.choose}</option>
                {wilayas.map((w) => (
                  <option key={w.code} value={w.code}>
                    {String(w.code).padStart(2, "0")} — {wilayaLabel(w)}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium">
                {t.checkout.commune}
              </label>
              <select
                className="input"
                value={commune}
                onChange={(e) => setCommune(e.target.value)}
                required
                disabled={!wilayaCode}
              >
                <option value="">{t.checkout.choose}</option>
                {communes.map((c) => (
                  <option key={c.name_fr} value={c.name_fr}>
                    {communeLabel(c)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <fieldset>
            <legend className="mb-2 text-sm font-medium">
              {t.checkout.deliveryType}
            </legend>
            <div className="flex flex-wrap gap-3">
              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--beige)]/30 px-3 py-2 text-[var(--beige)] has-[:checked]:border-[var(--beige)] has-[:checked]:bg-white/10">
                <input
                  type="radio"
                  name="delivery"
                  checked={deliveryType === "home"}
                  onChange={() => setDeliveryType("home")}
                />
                {t.checkout.home}
              </label>
              <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--beige)]/30 px-3 py-2 text-[var(--beige)] has-[:checked]:border-[var(--beige)] has-[:checked]:bg-white/10">
                <input
                  type="radio"
                  name="delivery"
                  checked={deliveryType === "stopdesk"}
                  onChange={() => setDeliveryType("stopdesk")}
                />
                {t.checkout.stopdesk}
              </label>
            </div>
          </fieldset>

          {deliveryType === "home" && (
            <div>
              <label className="mb-1 block text-sm font-medium">
                {t.checkout.address}
              </label>
              <textarea
                className="input min-h-[90px]"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
              />
            </div>
          )}

          <div>
            <label className="mb-1 block text-sm font-medium">
              {t.checkout.notes}
            </label>
            <textarea
              className="input min-h-[70px]"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          {error && (
            <p className="rounded-lg bg-[var(--beige-soft)] px-3 py-2 text-sm text-[var(--danger)]">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="btn btn-secondary w-full"
            disabled={loading}
          >
            {loading
              ? t.checkout.sending
              : format(t.checkout.confirm, { total: formatDZD(total) })}
          </button>
        </div>

        <aside className="card h-fit space-y-3">
          <h2 className="font-display text-xl text-[var(--beige)]">
            {t.checkout.summary}
          </h2>
          <ul className="space-y-2 text-sm text-[var(--beige)]">
            {items.map((i) => (
              <li key={i.variantId} className="flex justify-between gap-2">
                <span>
                  {i.productName} × {i.quantity}
                  <span className="block text-[var(--beige-muted)]">
                    {i.variantLabel}
                  </span>
                </span>
                <span className="shrink-0 font-medium">
                  {formatDZD(i.price * i.quantity)}
                </span>
              </li>
            ))}
          </ul>
          <div className="border-t border-[var(--beige)]/25 pt-3 text-sm text-[var(--beige)]">
            <div className="flex justify-between">
              <span>{t.checkout.subtotal}</span>
              <span>{formatDZD(subtotal)}</span>
            </div>
            <div className="mt-1 flex justify-between">
              <span>{t.checkout.shipping}</span>
              <span>{formatDZD(shippingFee)}</span>
            </div>
            <div className="mt-3 flex justify-between text-base font-semibold">
              <span>{t.checkout.totalCod}</span>
              <span className="text-[var(--beige-soft)]">
                {formatDZD(total)}
              </span>
            </div>
          </div>
        </aside>
      </form>
    </div>
  );
}
