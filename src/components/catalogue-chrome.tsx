"use client";

import Link from "next/link";
import { useI18n } from "@/components/i18n-provider";
import { localizeName } from "@/lib/i18n/localize";

type Category = {
  id: string;
  name: string;
  nameAr?: string | null;
  nameEn?: string | null;
  slug: string;
};

export function CatalogueChrome({
  count,
  q,
  categorie,
  categories,
  children,
}: {
  count: number;
  q?: string;
  categorie?: string;
  categories: Category[];
  children: React.ReactNode;
}) {
  const { t, format, locale } = useI18n();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-3xl text-[var(--ink)] sm:text-4xl">
        {t.catalog.title}
      </h1>
      <p className="mt-2 text-[var(--muted)]">
        {format(t.catalog.productsCount, { count })}
      </p>

      <form className="mt-6 flex flex-col gap-3 sm:flex-row" method="get">
        <input
          name="q"
          defaultValue={q}
          placeholder={t.catalog.search}
          className="input sm:max-w-xs"
        />
        <select
          name="categorie"
          defaultValue={categorie || ""}
          className="input sm:max-w-[220px]"
        >
          <option value="">{t.catalog.allCategories}</option>
          {categories.map((c) => (
            <option key={c.id} value={c.slug}>
              {localizeName(c, locale)}
            </option>
          ))}
        </select>
        <button type="submit" className="btn btn-primary sm:w-auto">
          {t.catalog.filter}
        </button>
        {(q || categorie) && (
          <Link href="/catalogue" className="btn btn-secondary sm:w-auto">
            {t.catalog.reset}
          </Link>
        )}
      </form>

      {children}

      {count === 0 && (
        <p className="mt-8 rounded-2xl border border-dashed border-[var(--border)] p-10 text-center text-[var(--muted)]">
          {t.catalog.empty}
        </p>
      )}
    </div>
  );
}
