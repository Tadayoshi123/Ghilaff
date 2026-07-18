"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/components/cart-provider";
import { useI18n } from "@/components/i18n-provider";
import { formatDZD } from "@/lib/utils";
import { Trash2 } from "lucide-react";

export default function CartPage() {
  const { items, updateQuantity, removeItem, subtotal, count } = useCart();
  const { t } = useI18n();

  if (count === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <h1 className="font-display text-3xl">{t.cart.empty}</h1>
        <p className="mt-2 text-[var(--muted)]">{t.cart.emptyHint}</p>
        <Link href="/catalogue" className="btn btn-primary mt-6 inline-flex">
          {t.cart.seeCatalog}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl sm:text-4xl">{t.cart.title}</h1>
      <ul className="mt-8 space-y-4">
        {items.map((item) => (
          <li
            key={item.variantId}
            className="card flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <div className="relative h-24 w-full shrink-0 overflow-hidden rounded-xl bg-[var(--brand-deep)] sm:h-20 sm:w-20">
              <Image
                src={item.image || "/placeholder-product.svg"}
                alt={item.productName}
                fill
                className="object-cover"
                unoptimized={Boolean(item.image?.startsWith("http"))}
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-[var(--beige)]">
                {item.productName}
              </p>
              <p className="text-sm text-[var(--beige-muted)]">
                {item.variantLabel}
              </p>
              <p className="mt-1 text-sm font-medium text-[var(--beige-soft)]">
                {formatDZD(item.price)}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min={1}
                max={item.maxStock}
                value={item.quantity}
                onChange={(e) =>
                  updateQuantity(item.variantId, Number(e.target.value) || 1)
                }
                className="input w-20"
              />
              <button
                type="button"
                onClick={() => removeItem(item.variantId)}
                className="rounded-lg p-2 text-[var(--beige-soft)] hover:bg-white/10"
                aria-label={t.cart.remove}
              >
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-8 flex flex-col items-stretch justify-between gap-4 border-t border-[var(--border)] pt-6 sm:flex-row sm:items-center">
        <p className="text-lg font-semibold">
          {t.cart.subtotal} :{" "}
          <span className="text-[var(--brand)]">{formatDZD(subtotal)}</span>
        </p>
        <Link href="/checkout" className="btn btn-primary">
          {t.cart.checkout}
        </Link>
      </div>
    </div>
  );
}
