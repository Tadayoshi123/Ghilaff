import "dotenv/config";
import path from "path";
import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import geoalgeria from "geoalgeria";

const dbUrl = process.env.DATABASE_URL ?? "file:./dev.db";
const resolved =
  dbUrl.startsWith("file:") && !dbUrl.startsWith("file:/")
    ? `file:${path
        .resolve(process.cwd(), dbUrl.replace(/^file:/, ""))
        .replace(/\\/g, "/")}`
    : dbUrl;
const adapter = new PrismaBetterSqlite3({ url: resolved });
const prisma = new PrismaClient({ adapter });

async function main() {
  const passwordHash = await bcrypt.hash("admin123", 10);

  await prisma.adminUser.upsert({
    where: { email: "admin@boutique.dz" },
    update: {},
    create: {
      email: "admin@boutique.dz",
      passwordHash,
      name: "Administrateur",
    },
  });

  await prisma.storeSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      storeName: "Boutique DZ",
      originWilayaCode: 16,
      originWilayaName: "Alger",
    },
  });

  const wilayas = geoalgeria.wilayas as Array<{
    code: number;
    name_fr: string;
  }>;

  // Default shipping rates: Alger cheaper, others tiered by region
  for (const w of wilayas) {
    const homePrice =
      w.code === 16 ? 400 : w.code <= 48 ? 600 : 800;
    const deskPrice =
      w.code === 16 ? 300 : w.code <= 48 ? 450 : 600;

    await prisma.shippingRate.upsert({
      where: {
        wilayaCode_type: { wilayaCode: w.code, type: "home" },
      },
      update: { wilayaName: w.name_fr, price: homePrice },
      create: {
        wilayaCode: w.code,
        wilayaName: w.name_fr,
        type: "home",
        price: homePrice,
      },
    });

    await prisma.shippingRate.upsert({
      where: {
        wilayaCode_type: { wilayaCode: w.code, type: "stopdesk" },
      },
      update: { wilayaName: w.name_fr, price: deskPrice },
      create: {
        wilayaCode: w.code,
        wilayaName: w.name_fr,
        type: "stopdesk",
        price: deskPrice,
      },
    });
  }

  const electronics = await prisma.category.upsert({
    where: { slug: "electronique" },
    update: {
      nameAr: "إلكترونيات",
      nameEn: "Electronics",
    },
    create: {
      name: "Électronique",
      nameAr: "إلكترونيات",
      nameEn: "Electronics",
      slug: "electronique",
      description: "Gadgets et accessoires",
    },
  });

  const fashion = await prisma.category.upsert({
    where: { slug: "mode" },
    update: {
      nameAr: "موضة",
      nameEn: "Fashion",
    },
    create: {
      name: "Mode",
      nameAr: "موضة",
      nameEn: "Fashion",
      slug: "mode",
      description: "Vêtements et accessoires",
    },
  });

  const maison = await prisma.category.upsert({
    where: { slug: "maison" },
    update: {
      nameAr: "منزل",
      nameEn: "Home",
    },
    create: {
      name: "Maison",
      nameAr: "منزل",
      nameEn: "Home",
      slug: "maison",
      description: "Déco et quotidien",
    },
  });

  const demoProducts = [
    {
      slug: "casque-bluetooth-pro",
      name: "Casque Bluetooth Pro",
      nameAr: "سماعة بلوتوث برو",
      nameEn: "Pro Bluetooth Headphones",
      description:
        "Casque sans fil avec réduction de bruit, autonomie 30h. Livraison partout en Algérie.",
      descriptionAr:
        "سماعة لاسلكية مع إلغاء الضوضاء، بطارية 30 ساعة. التوصيل في كامل الجزائر.",
      descriptionEn:
        "Wireless headphones with noise cancellation, 30h battery. Delivery across Algeria.",
      images: [
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800",
      ],
      categoryId: electronics.id,
      variants: [
        {
          sku: "CBN-NOIR",
          price: 4500,
          stock: 25,
          attributes: JSON.stringify({ color: "Noir" }),
        },
        {
          sku: "CBN-BLANC",
          price: 4500,
          stock: 15,
          attributes: JSON.stringify({ color: "Blanc" }),
        },
      ],
    },
    {
      slug: "tshirt-premium-coton",
      name: "T-shirt Premium Coton",
      nameAr: "تيشيرت قطن ممتاز",
      nameEn: "Premium Cotton T-Shirt",
      description:
        "T-shirt 100% coton, coupe moderne. Plusieurs tailles et couleurs disponibles.",
      descriptionAr:
        "تيشيرت 100٪ قطن، قصة عصرية. عدة مقاسات وألوان متوفرة.",
      descriptionEn:
        "100% cotton t-shirt, modern fit. Multiple sizes and colors available.",
      images: [
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800",
      ],
      categoryId: fashion.id,
      variants: [
        {
          sku: "TS-N-S",
          price: 1800,
          stock: 40,
          attributes: JSON.stringify({ color: "Noir", size: "S" }),
        },
        {
          sku: "TS-N-M",
          price: 1800,
          stock: 50,
          attributes: JSON.stringify({ color: "Noir", size: "M" }),
        },
        {
          sku: "TS-N-L",
          price: 1800,
          stock: 30,
          attributes: JSON.stringify({ color: "Noir", size: "L" }),
        },
        {
          sku: "TS-B-M",
          price: 1800,
          stock: 20,
          attributes: JSON.stringify({ color: "Blanc", size: "M" }),
        },
        {
          sku: "TS-B-L",
          price: 1800,
          stock: 18,
          attributes: JSON.stringify({ color: "Blanc", size: "L" }),
        },
      ],
    },
    {
      slug: "lampe-bureau-led",
      name: "Lampe de bureau LED",
      nameAr: "مصباح مكتب LED",
      nameEn: "LED Desk Lamp",
      description:
        "Lampe LED réglable, idéal bureau ou chambre. Design épuré.",
      descriptionAr:
        "مصباح LED قابل للتعديل، مثالي للمكتب أو الغرفة. تصميم بسيط.",
      descriptionEn:
        "Adjustable LED lamp, ideal for desk or bedroom. Clean design.",
      images: [
        "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800",
      ],
      categoryId: maison.id,
      variants: [
        {
          sku: "LED-DESK-01",
          price: 3200,
          stock: 35,
          attributes: JSON.stringify({}),
        },
      ],
    },
  ];

  for (const p of demoProducts) {
    const existing = await prisma.product.findUnique({
      where: { slug: p.slug },
    });

    if (existing) {
      await prisma.product.update({
        where: { id: existing.id },
        data: {
          name: p.name,
          nameAr: p.nameAr,
          nameEn: p.nameEn,
          description: p.description,
          descriptionAr: p.descriptionAr,
          descriptionEn: p.descriptionEn,
          images: JSON.stringify(p.images),
          categoryId: p.categoryId,
        },
      });
    } else {
      await prisma.product.create({
        data: {
          name: p.name,
          nameAr: p.nameAr,
          nameEn: p.nameEn,
          slug: p.slug,
          description: p.description,
          descriptionAr: p.descriptionAr,
          descriptionEn: p.descriptionEn,
          images: JSON.stringify(p.images),
          categoryId: p.categoryId,
          variants: { create: p.variants },
        },
      });
    }
  }

  await prisma.storeSettings.update({
    where: { id: "default" },
    data: { storeName: "Ghilaff" },
  });

  console.log("Seed OK — admin@boutique.dz / admin123");
  console.log(`Wilayas tarifées: ${wilayas.length}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
