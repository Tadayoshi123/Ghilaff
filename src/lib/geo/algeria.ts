import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const geoalgeria = require("geoalgeria") as {
  wilayas: Wilaya[];
  communes: Commune[];
};

export type Wilaya = {
  code: number;
  name_fr: string;
  name_ar: string;
};

export type Commune = {
  name_fr: string;
  name_ar: string;
  wilaya_code: number;
  code_commune?: number;
};

export function getWilayas(): Wilaya[] {
  return geoalgeria.wilayas.slice().sort((a, b) => a.code - b.code);
}

export function getWilayaByCode(code: number): Wilaya | undefined {
  return getWilayas().find((w) => w.code === code);
}

export function getCommunesByWilaya(wilayaCode: number): Commune[] {
  return geoalgeria.communes
    .filter((c) => c.wilaya_code === wilayaCode)
    .slice()
    .sort((a, b) => a.name_fr.localeCompare(b.name_fr, "fr"));
}

export function findCommune(
  wilayaCode: number,
  name: string
): Commune | undefined {
  const lower = name.trim().toLowerCase();
  return getCommunesByWilaya(wilayaCode).find(
    (c) => c.name_fr.toLowerCase() === lower || c.name_ar === name.trim()
  );
}
