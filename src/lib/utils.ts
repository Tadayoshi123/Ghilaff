import { clsx, type ClassValue } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatDZD(amount: number): string {
  return new Intl.NumberFormat("fr-DZ", {
    style: "currency",
    currency: "DZD",
    maximumFractionDigits: 0,
  }).format(amount);
}

/** Algerian mobile: 05/06/07 + 8 digits, or +213 */
export function isValidAlgerianPhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-.]/g, "");
  return /^(?:\+213|0)[567]\d{8}$/.test(cleaned);
}

export function normalizeAlgerianPhone(phone: string): string {
  const cleaned = phone.replace(/[\s\-.]/g, "");
  if (cleaned.startsWith("+213")) {
    return "0" + cleaned.slice(4);
  }
  return cleaned;
}

export function parseJsonArray(value: string): string[] {
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.map(String) : [];
  } catch {
    return [];
  }
}

export function parseAttributes(value: string): Record<string, string> {
  try {
    const parsed = JSON.parse(value);
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return Object.fromEntries(
        Object.entries(parsed).map(([k, v]) => [k, String(v)])
      );
    }
  } catch {
    /* ignore */
  }
  return {};
}

export function formatVariantLabel(attributes: Record<string, string>): string {
  const values = Object.values(attributes).filter(Boolean);
  return values.length ? values.join(" · ") : "Standard";
}

export function generateOrderReference(): string {
  const now = new Date();
  const date = now.toISOString().slice(0, 10).replace(/-/g, "");
  const rand = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `DZ-${date}-${rand}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
