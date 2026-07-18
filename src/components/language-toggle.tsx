"use client";

import { LOCALES, type Locale } from "@/lib/i18n/dictionaries";
import { useI18n } from "@/components/i18n-provider";

type Props = {
  variant?: "onBrand" | "onLight";
};

export function LanguageToggle({ variant = "onBrand" }: Props) {
  const { locale, setLocale } = useI18n();
  const onLight = variant === "onLight";

  return (
    <div
      className={`flex items-center rounded-lg border p-0.5 ${
        onLight
          ? "border-[var(--border)] bg-[var(--sand)]"
          : "border-[var(--beige)]/30 bg-black/10"
      }`}
      role="group"
      aria-label="Language"
    >
      {LOCALES.map((item) => {
        const active = locale === item.code;
        return (
          <button
            key={item.code}
            type="button"
            title={item.label}
            onClick={() => setLocale(item.code as Locale)}
            className={`min-w-8 rounded-md px-2 py-1 text-xs font-semibold transition ${
              active
                ? onLight
                  ? "bg-[var(--brand)] text-[var(--beige)]"
                  : "bg-[var(--beige)] text-[var(--brand-deep)]"
                : onLight
                  ? "text-[var(--muted)] hover:bg-white hover:text-[var(--ink)]"
                  : "text-[var(--beige)]/80 hover:bg-white/10 hover:text-[var(--beige)]"
            }`}
          >
            {item.short}
          </button>
        );
      })}
    </div>
  );
}
