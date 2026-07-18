"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";
import { useI18n } from "@/components/i18n-provider";
import { LanguageToggle } from "@/components/language-toggle";

const links = [
  { href: "/admin", key: "dashboard" as const },
  { href: "/admin/produits", key: "products" as const },
  { href: "/admin/commandes", key: "orders" as const },
  { href: "/admin/clients", key: "clients" as const },
  { href: "/admin/livraison", key: "shipping" as const },
];

export function AdminSidebar({ email }: { email?: string | null }) {
  const { t } = useI18n();
  const a = t.admin;

  return (
    <aside className="w-full shrink-0 lg:w-56">
      <div className="card sticky top-4 space-y-1">
        <div className="mb-3 flex items-center justify-between gap-2">
          <p className="font-display text-lg text-[var(--beige)]">{a.title}</p>
          <LanguageToggle />
        </div>
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="block rounded-lg px-3 py-2 text-sm font-medium text-[var(--beige)]/80 hover:bg-white/10 hover:text-[var(--beige)]"
          >
            {a[l.key]}
          </Link>
        ))}
        <Link
          href="/"
          className="mt-2 block rounded-lg px-3 py-2 text-sm text-[var(--beige)] hover:underline"
        >
          {a.store}
        </Link>
        <button
          type="button"
          onClick={() => signOut({ callbackUrl: "/admin/login" })}
          className="mt-2 w-full rounded-lg px-3 py-2 text-left text-sm text-[var(--beige-muted)] hover:bg-white/10 hover:text-[var(--beige)]"
        >
          {a.logout}
        </button>
        {email && (
          <p className="mt-3 truncate text-xs text-[var(--beige-muted)]">
            {email}
          </p>
        )}
      </div>
    </aside>
  );
}

export function AdminLoginShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-md space-y-4 px-4 py-16">
      <div className="flex justify-end">
        <LanguageToggle variant="onLight" />
      </div>
      {children}
    </div>
  );
}
