"use client";

import Link from "next/link";
import Image from "next/image";
import { formatDZD, parseJsonArray } from "@/lib/utils";
import { useI18n } from "@/components/i18n-provider";
import { localizeName } from "@/lib/i18n/localize";

type Props = {
  slug: string;
  name: string;
  nameAr?: string | null;
  nameEn?: string | null;
  images: string;
  priceFrom: number;
  categoryName?: string | null;
  categoryNameAr?: string | null;
  categoryNameEn?: string | null;
};

export function ProductCard({
  slug,
  name,
  nameAr,
  nameEn,
  images,
  priceFrom,
  categoryName,
  categoryNameAr,
  categoryNameEn,
}: Props) {
  const { t, format, locale } = useI18n();
  const imgs = parseJsonArray(images);
  const cover = imgs[0] || "/placeholder-product.svg";
  const displayName = localizeName({ name, nameAr, nameEn }, locale);
  const displayCategory =
    categoryName != null
      ? localizeName(
          { name: categoryName, nameAr: categoryNameAr, nameEn: categoryNameEn },
          locale
        )
      : null;

  return (
    <Link
      href={`/produit/${slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--brand-deep)] bg-[var(--brand)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[var(--brand-deep)]">
        <Image
          src={cover}
          alt={displayName}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          unoptimized={cover.startsWith("http")}
        />
      </div>
      <div className="flex flex-1 flex-col gap-1 p-4">
        {displayCategory && (
          <span className="text-xs font-medium uppercase tracking-wide text-[var(--beige-muted)]">
            {displayCategory}
          </span>
        )}
        <h3 className="font-display text-lg text-[var(--beige)]">
          {displayName}
        </h3>
        <p className="mt-auto pt-2 text-sm font-semibold text-[var(--beige-soft)]">
          {format(t.common.fromPrice, { price: formatDZD(priceFrom) })}
        </p>
      </div>
    </Link>
  );
}
