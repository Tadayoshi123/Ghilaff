"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingBag, PackageSearch } from "lucide-react";
import { useCart } from "@/components/cart-provider";
import { useI18n } from "@/components/i18n-provider";
import { LanguageToggle } from "@/components/language-toggle";

export function StoreHeader() {
  const { count } = useCart();
  const { t } = useI18n();

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--brand-deep)] bg-[var(--brand)] shadow-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-6">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2"
          aria-label={`${t.brandLatin} — ${t.brand}`}
        >
          <Image
            src="/logo-ghilaf.png"
            alt={t.brand}
            width={44}
            height={44}
            className="h-10 w-10 rounded-md object-cover sm:h-11 sm:w-11"
            priority
          />
          <span className="hidden font-display text-lg tracking-tight text-[var(--beige)] sm:inline sm:text-xl">
            {t.brandLatin}
          </span>
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          <LanguageToggle />
          <Link
            href="/catalogue"
            className="rounded-lg px-2 py-2 text-sm font-medium text-[var(--beige)]/85 transition hover:bg-white/10 hover:text-[var(--beige)] sm:px-3"
          >
            {t.nav.catalog}
          </Link>
          <Link
            href="/suivi"
            className="hidden items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-[var(--beige)]/85 transition hover:bg-white/10 hover:text-[var(--beige)] sm:flex"
          >
            <PackageSearch className="h-4 w-4" />
            {t.nav.track}
          </Link>
          <Link
            href="/panier"
            className="relative flex items-center gap-1.5 rounded-lg bg-[var(--beige)] px-2.5 py-2 text-sm font-semibold text-[var(--brand-deep)] transition hover:bg-[var(--beige-soft)] sm:px-3"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">{t.nav.cart}</span>
            {count > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--brand-deep)] px-1 text-[10px] font-bold text-[var(--beige)]">
                {count}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function StoreFooter() {
  const { t } = useI18n();

  return (
    <footer className="mt-auto border-t border-[var(--brand-deep)] bg-[var(--brand)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-[var(--beige)]/80 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3">
          <Image
            src="/logo-ghilaf.png"
            alt={t.brand}
            width={36}
            height={36}
            className="h-9 w-9 rounded-md object-cover"
          />
          <p>
            © {new Date().getFullYear()}{" "}
            <span className="font-display text-[var(--beige)]">
              {t.brandLatin}
            </span>{" "}
            — {t.footer.delivery}
          </p>
        </div>
        <div className="flex gap-4">
          <Link href="/suivi" className="hover:text-[var(--beige)]">
            {t.footer.trackOrder}
          </Link>
          <Link href="/admin" className="hover:text-[var(--beige)]">
            {t.footer.admin}
          </Link>
        </div>
      </div>
    </footer>
  );
}
