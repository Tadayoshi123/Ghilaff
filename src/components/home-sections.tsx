"use client";

import Link from "next/link";
import { Truck, MapPin, Banknote } from "lucide-react";
import { useI18n } from "@/components/i18n-provider";

export function HomeHero() {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden bg-[var(--brand)]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_100%_0%,rgba(232,220,200,0.18),transparent_55%)]" />
      <div className="relative mx-auto flex min-h-[58vh] max-w-6xl flex-col justify-end px-4 pb-16 pt-24 sm:px-6 sm:pb-20">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[var(--beige)]">
          {t.home.eyebrow}
        </p>
        <h1 className="font-display max-w-2xl text-4xl leading-tight text-[var(--beige)] sm:text-5xl md:text-6xl">
          <span className="block text-5xl sm:text-6xl md:text-7xl">{t.brand}</span>
          <span className="mt-1 block text-2xl font-medium tracking-wide sm:text-3xl">
            {t.brandLatin}
          </span>
        </h1>
        <p className="mt-4 max-w-lg text-base text-[var(--beige)]/85 sm:text-lg">
          {t.home.tagline}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/catalogue" className="btn btn-secondary">
            {t.home.seeCatalog}
          </Link>
          <Link
            href="/suivi"
            className="btn border border-[var(--beige)]/40 bg-transparent text-[var(--beige)] hover:bg-white/10"
          >
            {t.home.trackOrder}
          </Link>
        </div>
      </div>
    </section>
  );
}

export function HomeFeatures() {
  const { t } = useI18n();

  const features = [
    {
      icon: MapPin,
      title: t.home.featureNationwide,
      text: t.home.featureNationwideText,
    },
    {
      icon: Banknote,
      title: t.home.featureCod,
      text: t.home.featureCodText,
    },
    {
      icon: Truck,
      title: t.home.featureShipping,
      text: t.home.featureShippingText,
    },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="grid gap-4 sm:grid-cols-3">
        {features.map(({ icon: Icon, title, text }) => (
          <div key={title} className="card flex gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--beige)]/20 text-[var(--beige)]">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-semibold text-[var(--beige)]">{title}</h2>
              <p className="mt-1 text-sm text-[var(--beige-muted)]">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function HomeNewArrivalsHeader({
  hasLink,
}: {
  hasLink: boolean;
}) {
  const { t } = useI18n();

  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        <h2 className="font-display text-3xl text-[var(--ink)]">
          {t.home.newArrivals}
        </h2>
        <p className="mt-1 text-[var(--muted)]">{t.home.newArrivalsSub}</p>
      </div>
      {hasLink && (
        <Link
          href="/catalogue"
          className="text-sm font-semibold text-[var(--brand)] hover:underline"
        >
          {t.home.seeAll}
        </Link>
      )}
    </div>
  );
}

export function HomeEmptyProducts() {
  const { t } = useI18n();
  return (
    <p className="rounded-2xl border border-dashed border-[var(--border)] p-10 text-center text-[var(--muted)]">
      {t.home.noProducts}
    </p>
  );
}
