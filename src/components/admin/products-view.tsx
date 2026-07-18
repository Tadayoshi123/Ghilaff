"use client";

import Link from "next/link";
import { useI18n } from "@/components/i18n-provider";
import { formatDZD, formatVariantLabel, parseAttributes } from "@/lib/utils";
import { localizeName } from "@/lib/i18n/localize";

type ProductRow = {
  id: string;
  name: string;
  nameAr?: string | null;
  nameEn?: string | null;
  active: boolean;
  categoryName?: string | null;
  categoryNameAr?: string | null;
  categoryNameEn?: string | null;
  variants: {
    id: string;
    price: number;
    stock: number;
    attributes: string;
  }[];
};

export function AdminProductsView({ products }: { products: ProductRow[] }) {
  const { t, locale } = useI18n();
  const a = t.admin;

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="font-display text-3xl">{a.products}</h1>
        <Link href="/admin/produits/nouveau" className="btn btn-primary">
          {a.newProduct}
        </Link>
      </div>

      <div className="mt-6 space-y-4">
        {products.map((p) => {
          const stock = p.variants.reduce((s, v) => s + v.stock, 0);
          const minPrice = Math.min(...p.variants.map((v) => v.price), 0);
          const displayName = localizeName(p, locale);
          const category =
            p.categoryName != null
              ? localizeName(
                  {
                    name: p.categoryName,
                    nameAr: p.categoryNameAr,
                    nameEn: p.categoryNameEn,
                  },
                  locale
                )
              : null;

          return (
            <div key={p.id} className="card-panel">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-semibold">{displayName}</h2>
                    {!p.active && (
                      <span className="rounded-full bg-red-50 px-2 py-0.5 text-xs text-[var(--danger)]">
                        {a.inactive}
                      </span>
                    )}
                    {category && (
                      <span className="rounded-full bg-[var(--sand)] px-2 py-0.5 text-xs text-[var(--muted)]">
                        {category}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {p.variants.length} {a.variants} · {a.stockTotal} {stock} ·{" "}
                    {a.fromPrice}{" "}
                    {formatDZD(Number.isFinite(minPrice) ? minPrice : 0)}
                  </p>
                  <ul className="mt-2 flex flex-wrap gap-2 text-xs text-[var(--muted)]">
                    {p.variants.map((v) => (
                      <li
                        key={v.id}
                        className="rounded-md border border-[var(--border)] px-2 py-1"
                      >
                        {formatVariantLabel(parseAttributes(v.attributes))} ·{" "}
                        {formatDZD(v.price)} · {a.stock.toLowerCase()} {v.stock}
                      </li>
                    ))}
                  </ul>
                </div>
                <Link href={`/admin/produits/${p.id}`} className="btn btn-secondary">
                  {a.edit}
                </Link>
              </div>
            </div>
          );
        })}
        {products.length === 0 && (
          <p className="card-panel text-center text-[var(--muted)]">
            {a.noProducts}
          </p>
        )}
      </div>
    </div>
  );
}
