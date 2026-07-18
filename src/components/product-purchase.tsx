"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { useCart } from "@/components/cart-provider";
import { useI18n } from "@/components/i18n-provider";
import {
  localizeAttrValue,
  localizeAttributes,
  localizeDescription,
  localizeName,
} from "@/lib/i18n/localize";
import {
  formatDZD,
  formatVariantLabel,
  parseAttributes,
  parseJsonArray,
} from "@/lib/utils";

type Variant = {
  id: string;
  price: number;
  stock: number;
  attributes: string;
  image: string | null;
};

type Props = {
  product: {
    id: string;
    name: string;
    nameAr?: string | null;
    nameEn?: string | null;
    description: string;
    descriptionAr?: string | null;
    descriptionEn?: string | null;
    images: string;
    categoryName?: string | null;
    categoryNameAr?: string | null;
    categoryNameEn?: string | null;
  };
  variants: Variant[];
};

export function ProductPurchase({ product, variants }: Props) {
  const { addItem } = useCart();
  const { t, format, locale } = useI18n();
  const [selectedId, setSelectedId] = useState(variants[0]?.id ?? "");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const selected = variants.find((v) => v.id === selectedId) ?? variants[0];
  const images = parseJsonArray(product.images);
  const cover = selected?.image || images[0] || "/placeholder-product.svg";

  const displayName = localizeName(product, locale);
  const displayDescription = localizeDescription(product, locale);
  const displayCategory = product.categoryName
    ? localizeName(
        {
          name: product.categoryName,
          nameAr: product.categoryNameAr,
          nameEn: product.categoryNameEn,
        },
        locale
      )
    : null;

  const attrOptions = useMemo(() => {
    const keys = new Set<string>();
    variants.forEach((v) => {
      Object.keys(parseAttributes(v.attributes)).forEach((k) => keys.add(k));
    });
    return Array.from(keys);
  }, [variants]);

  const currentAttrs = selected ? parseAttributes(selected.attributes) : {};

  function selectByAttr(key: string, value: string) {
    const next = { ...currentAttrs, [key]: value };
    const match = variants.find((v) => {
      const a = parseAttributes(v.attributes);
      return Object.entries(next).every(([k, val]) => a[k] === val);
    });
    if (match) {
      setSelectedId(match.id);
      setQty(1);
    }
  }

  function handleAdd() {
    if (!selected || selected.stock < 1) return;
    const attrs = parseAttributes(selected.attributes);
    addItem({
      variantId: selected.id,
      productId: product.id,
      productName: displayName,
      variantLabel: formatVariantLabel(localizeAttributes(attrs, locale)),
      price: selected.price,
      image: cover,
      maxStock: selected.stock,
      quantity: qty,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  if (!selected) {
    return <p className="text-[var(--muted)]">{t.product.unavailable}</p>;
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-[var(--sand)]">
        <Image
          src={cover}
          alt={displayName}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
          unoptimized={cover.startsWith("http")}
          priority
        />
      </div>

      <div>
        {displayCategory && (
          <p className="text-sm font-medium uppercase tracking-wide text-[var(--muted)]">
            {displayCategory}
          </p>
        )}
        <h1 className="font-display mt-1 text-3xl text-[var(--ink)] sm:text-4xl">
          {displayName}
        </h1>
        <p className="mt-4 text-[var(--muted)] leading-relaxed">
          {displayDescription}
        </p>
        <p className="mt-6 text-2xl font-semibold text-[var(--brand)]">
          {formatDZD(selected.price)}
        </p>
        <p className="mt-1 text-sm text-[var(--muted)]">
          {selected.stock > 0
            ? format(t.product.inStock, { count: selected.stock })
            : t.product.outOfStock}
        </p>

        {attrOptions.map((key) => {
          const values = Array.from(
            new Set(
              variants
                .map((v) => parseAttributes(v.attributes)[key])
                .filter(Boolean)
            )
          );
          if (values.length <= 1) return null;
          return (
            <div key={key} className="mt-5">
              <p className="mb-2 text-sm font-medium capitalize">{key}</p>
              <div className="flex flex-wrap gap-2">
                {values.map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => selectByAttr(key, val)}
                    className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition ${
                      currentAttrs[key] === val
                        ? "border-[var(--brand)] bg-[var(--accent-soft)] text-[var(--brand)]"
                        : "border-[var(--border)] hover:border-[var(--muted)]"
                    }`}
                  >
                    {localizeAttrValue(val, locale)}
                  </button>
                ))}
              </div>
            </div>
          );
        })}

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-sm">
            {t.product.qty}
            <input
              type="number"
              min={1}
              max={selected.stock}
              value={qty}
              onChange={(e) =>
                setQty(
                  Math.min(
                    selected.stock,
                    Math.max(1, Number(e.target.value) || 1)
                  )
                )
              }
              className="input w-20"
              disabled={selected.stock < 1}
            />
          </label>
          <button
            type="button"
            className="btn btn-primary"
            disabled={selected.stock < 1}
            onClick={handleAdd}
          >
            {added ? t.product.added : t.product.addToCart}
          </button>
        </div>
      </div>
    </div>
  );
}
