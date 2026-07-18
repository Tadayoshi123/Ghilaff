import type { Locale } from "@/lib/i18n/dictionaries";

type Named = {
  name: string;
  nameAr?: string | null;
  nameEn?: string | null;
};

type Described = Named & {
  description: string;
  descriptionAr?: string | null;
  descriptionEn?: string | null;
};

/** Common attribute value translations (variant labels) */
const ATTR_VALUES: Record<string, { ar: string; en: string }> = {
  Noir: { ar: "أسود", en: "Black" },
  Blanc: { ar: "أبيض", en: "White" },
  Rouge: { ar: "أحمر", en: "Red" },
  Bleu: { ar: "أزرق", en: "Blue" },
  Vert: { ar: "أخضر", en: "Green" },
  Beige: { ar: "بيج", en: "Beige" },
  Gris: { ar: "رمادي", en: "Grey" },
  Standard: { ar: "عادي", en: "Standard" },
};

export function localizeName(item: Named, locale: Locale): string {
  if (locale === "ar" && item.nameAr) return item.nameAr;
  if (locale === "en" && item.nameEn) return item.nameEn;
  return item.name;
}

export function localizeDescription(item: Described, locale: Locale): string {
  if (locale === "ar" && item.descriptionAr) return item.descriptionAr;
  if (locale === "en" && item.descriptionEn) return item.descriptionEn;
  return item.description;
}

export function localizeAttrValue(value: string, locale: Locale): string {
  if (locale === "fr") return value;
  const mapped = ATTR_VALUES[value];
  if (!mapped) return value;
  return locale === "ar" ? mapped.ar : mapped.en;
}

export function localizeAttributes(
  attributes: Record<string, string>,
  locale: Locale
): Record<string, string> {
  return Object.fromEntries(
    Object.entries(attributes).map(([k, v]) => [
      k,
      localizeAttrValue(v, locale),
    ])
  );
}
