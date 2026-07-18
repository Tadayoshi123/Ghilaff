/**
 * Amana Speed Service API client (Ecotrack clone).
 * Auth: Bearer token only — dashboard https://amana.ecotrack.dz
 */

export type AmanaCreateParcelInput = {
  reference: string;
  customerName: string;
  phone: string;
  address: string;
  wilayaCode: number;
  commune: string;
  amount: number;
  productList: string;
  isStopdesk: boolean;
  remark?: string;
};

export type AmanaCreateResult = {
  success: boolean;
  trackingNumber?: string;
  labelUrl?: string;
  status?: string;
  raw?: unknown;
  error?: string;
};

function getConfig() {
  const token = process.env.AMANA_API_TOKEN?.trim();
  const base = (
    process.env.AMANA_API_BASE?.trim() || "https://amana.ecotrack.dz"
  ).replace(/\/$/, "");

  return { token, base };
}

function authHeaders(token: string): HeadersInit {
  return {
    Accept: "application/json",
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

function extractTracking(raw: Record<string, unknown>): string | undefined {
  if (typeof raw.tracking === "string" && raw.tracking) return raw.tracking;
  if (typeof raw.trackings === "string" && raw.trackings) return raw.trackings;
  if (typeof raw.tracking_number === "string" && raw.tracking_number) {
    return raw.tracking_number;
  }
  if (typeof raw.tracking_id === "string" && raw.tracking_id) {
    return raw.tracking_id;
  }
  if (typeof raw.data === "object" && raw.data !== null) {
    const data = raw.data as Record<string, unknown>;
    if (typeof data.tracking === "string" && data.tracking) return data.tracking;
    if (typeof data.tracking_number === "string" && data.tracking_number) {
      return data.tracking_number;
    }
  }
  return undefined;
}

export function isAmanaConfigured(): boolean {
  return Boolean(getConfig().token);
}

export async function createAmanaParcel(
  input: AmanaCreateParcelInput
): Promise<AmanaCreateResult> {
  const { token, base } = getConfig();

  if (!token) {
    return {
      success: false,
      error: "Amana non configuré. Ajoutez AMANA_API_TOKEN dans .env",
    };
  }

  const payload = {
    reference: input.reference,
    nom_client: input.customerName,
    telephone: input.phone,
    adresse: input.address,
    commune: input.commune,
    code_wilaya: input.wilayaCode,
    montant: input.amount,
    produit: input.productList,
    type: 1,
    stop_desk: input.isStopdesk ? 1 : 0,
    remarque: input.remark ?? "",
  };

  try {
    const res = await fetch(`${base}/api/v1/create/order`, {
      method: "POST",
      headers: authHeaders(token),
      body: JSON.stringify(payload),
    });

    const raw = (await res.json().catch(() => ({}))) as Record<
      string,
      unknown
    >;

    if (!res.ok || raw.success === false) {
      return {
        success: false,
        error:
          (typeof raw.message === "string" && raw.message) ||
          (typeof raw.error === "string" && raw.error) ||
          `Erreur Amana HTTP ${res.status}`,
        raw,
      };
    }

    const tracking = extractTracking(raw);
    if (!tracking) {
      return {
        success: false,
        error: "Amana n'a pas renvoyé de numéro de suivi",
        raw,
      };
    }

    const labelUrl = `${base}/api/v1/get/order/label?tracking=${encodeURIComponent(tracking)}`;

    return {
      success: true,
      trackingNumber: tracking,
      labelUrl,
      status: "created",
      raw,
    };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : "Échec appel Amana",
    };
  }
}

export async function getAmanaTracking(
  trackingNumber: string
): Promise<{ status?: string; raw?: unknown; error?: string }> {
  const { token, base } = getConfig();
  if (!token) {
    return { error: "Amana non configuré" };
  }

  try {
    const res = await fetch(
      `${base}/api/v1/get/tracking/${encodeURIComponent(trackingNumber)}`,
      { headers: { Accept: "application/json", Authorization: `Bearer ${token}` } }
    );
    const raw = await res.json().catch(() => ({}));
    if (!res.ok) {
      return { error: `HTTP ${res.status}`, raw };
    }

    const row =
      typeof raw === "object" &&
      raw !== null &&
      "data" in raw &&
      typeof (raw as { data: unknown }).data === "object" &&
      (raw as { data: unknown }).data !== null
        ? ((raw as { data: Record<string, unknown> }).data)
        : (raw as Record<string, unknown>);

    const status =
      (typeof row.status === "string" && row.status) ||
      (typeof row.situation === "string" && row.situation) ||
      undefined;

    return { status, raw };
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : "Échec suivi Amana",
    };
  }
}
