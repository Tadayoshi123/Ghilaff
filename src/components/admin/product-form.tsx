"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useI18n } from "@/components/i18n-provider";
import { interpolate } from "@/lib/i18n/dictionaries";

type Category = { id: string; name: string };
type VariantForm = {
  id?: string;
  sku: string;
  price: number;
  stock: number;
  attributes: string;
  image: string;
  active: boolean;
};

type Props = {
  categories: Category[];
  product?: {
    id: string;
    name: string;
    nameAr?: string | null;
    nameEn?: string | null;
    slug: string;
    description: string;
    descriptionAr?: string | null;
    descriptionEn?: string | null;
    images: string;
    active: boolean;
    categoryId: string | null;
    variants: {
      id: string;
      sku: string;
      price: number;
      stock: number;
      attributes: string;
      image: string | null;
      active: boolean;
    }[];
  };
};

export function ProductForm({ categories, product }: Props) {
  const { t } = useI18n();
  const a = t.admin;
  const router = useRouter();
  const [name, setName] = useState(product?.name ?? "");
  const [nameAr, setNameAr] = useState(product?.nameAr ?? "");
  const [nameEn, setNameEn] = useState(product?.nameEn ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [descriptionAr, setDescriptionAr] = useState(
    product?.descriptionAr ?? ""
  );
  const [descriptionEn, setDescriptionEn] = useState(
    product?.descriptionEn ?? ""
  );
  const [images, setImages] = useState(() => {
    try {
      return (JSON.parse(product?.images || "[]") as string[]).join("\n");
    } catch {
      return "";
    }
  });
  const [categoryId, setCategoryId] = useState(product?.categoryId ?? "");
  const [active, setActive] = useState(product?.active ?? true);
  const [variants, setVariants] = useState<VariantForm[]>(
    product?.variants.map((v) => ({
      id: v.id,
      sku: v.sku,
      price: v.price,
      stock: v.stock,
      attributes: v.attributes,
      image: v.image ?? "",
      active: v.active,
    })) ?? [
      {
        sku: "",
        price: 0,
        stock: 0,
        attributes: "{}",
        image: "",
        active: true,
      },
    ]
  );
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function updateVariant(index: number, patch: Partial<VariantForm>) {
    setVariants((prev) =>
      prev.map((v, i) => (i === index ? { ...v, ...patch } : v))
    );
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const payload = {
      name,
      nameAr: nameAr.trim() || null,
      nameEn: nameEn.trim() || null,
      slug: slug || undefined,
      description,
      descriptionAr: descriptionAr.trim() || null,
      descriptionEn: descriptionEn.trim() || null,
      images: images
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      categoryId: categoryId || null,
      active,
      variants: variants.map((v) => ({
        id: v.id,
        sku: v.sku,
        price: Number(v.price),
        stock: Number(v.stock),
        attributes: v.attributes || "{}",
        image: v.image || null,
        active: v.active,
      })),
    };

    try {
      const res = await fetch(
        product ? `/api/admin/products/${product.id}` : "/api/admin/products",
        {
          method: product ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || a.error);
        return;
      }
      router.push("/admin/produits");
      router.refresh();
    } catch {
      setError(a.networkError);
    } finally {
      setLoading(false);
    }
  }

  async function onDelete() {
    if (!product || !confirm(a.delete + " ?")) return;
    setLoading(true);
    const res = await fetch(`/api/admin/products/${product.id}`, {
      method: "DELETE",
    });
    setLoading(false);
    if (res.ok) {
      router.push("/admin/produits");
      router.refresh();
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <h1 className="font-display text-3xl">
        {product
          ? interpolate(a.editProduct, { name: product.name })
          : a.newProductTitle}
      </h1>
      <div className="card-panel space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium">{a.nameFr}</label>
            <input
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">{a.slug}</label>
            <input
              className="input"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="ex. casque-bluetooth"
            />
            <p className="mt-1 text-xs text-[var(--muted)]">{a.slugHelp}</p>
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">{a.nameAr}</label>
            <input
              className="input"
              dir="rtl"
              value={nameAr}
              onChange={(e) => setNameAr(e.target.value)}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">{a.nameEn}</label>
            <input
              className="input"
              value={nameEn}
              onChange={(e) => setNameEn(e.target.value)}
            />
          </div>
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">{a.descFr}</label>
          <textarea
            className="input min-h-[90px]"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">{a.descAr}</label>
          <textarea
            className="input min-h-[90px]"
            dir="rtl"
            value={descriptionAr}
            onChange={(e) => setDescriptionAr(e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">{a.descEn}</label>
          <textarea
            className="input min-h-[90px]"
            value={descriptionEn}
            onChange={(e) => setDescriptionEn(e.target.value)}
          />
        </div>
        <div>
          <label className="mb-1 block text-sm font-medium">{a.images}</label>
          <textarea
            className="input min-h-[80px] font-mono text-sm"
            value={images}
            onChange={(e) => setImages(e.target.value)}
          />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-medium">{a.category}</label>
            <select
              className="input"
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
            >
              <option value="">{a.none}</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <label className="flex items-end gap-2 pb-2 text-sm">
            <input
              type="checkbox"
              checked={active}
              onChange={(e) => setActive(e.target.checked)}
            />
            {a.activeProduct}
          </label>
        </div>
      </div>

      <div className="card-panel space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-xl">{a.variants}</h2>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() =>
              setVariants((v) => [
                ...v,
                {
                  sku: "",
                  price: 0,
                  stock: 0,
                  attributes: "{}",
                  image: "",
                  active: true,
                },
              ])
            }
          >
            {a.addVariant}
          </button>
        </div>
        <p className="text-xs text-[var(--muted)]">{a.variantsHelp}</p>
        {variants.map((v, i) => (
          <div
            key={i}
            className="grid gap-3 rounded-xl border border-[var(--border)] p-3 sm:grid-cols-2 lg:grid-cols-3"
          >
            <input
              className="input"
              placeholder={a.sku}
              value={v.sku}
              onChange={(e) => updateVariant(i, { sku: e.target.value })}
              required
            />
            <input
              className="input"
              type="number"
              placeholder={a.price}
              value={v.price}
              onChange={(e) =>
                updateVariant(i, { price: Number(e.target.value) })
              }
              required
            />
            <input
              className="input"
              type="number"
              placeholder={a.stock}
              value={v.stock}
              onChange={(e) =>
                updateVariant(i, { stock: Number(e.target.value) })
              }
              required
            />
            <input
              className="input sm:col-span-2"
              placeholder={a.attributes}
              value={v.attributes}
              onChange={(e) => updateVariant(i, { attributes: e.target.value })}
            />
            <label className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={v.active}
                onChange={(e) =>
                  updateVariant(i, { active: e.target.checked })
                }
              />
              {a.active}
            </label>
            {variants.length > 1 && (
              <button
                type="button"
                className="text-sm text-[var(--danger)]"
                onClick={() =>
                  setVariants((prev) => prev.filter((_, idx) => idx !== i))
                }
              >
                {a.remove}
              </button>
            )}
          </div>
        ))}
      </div>

      {error && <p className="text-sm text-[var(--danger)]">{error}</p>}

      <div className="flex flex-wrap gap-3">
        <button type="submit" className="btn btn-primary" disabled={loading}>
          {loading ? a.saving : a.save}
        </button>
        {product && (
          <button
            type="button"
            className="btn btn-danger"
            onClick={onDelete}
            disabled={loading}
          >
            {a.delete}
          </button>
        )}
      </div>
    </form>
  );
}
