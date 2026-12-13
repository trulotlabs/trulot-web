import { head, put } from "@vercel/blob";
import { z } from "zod";

const parcelLayer =
  "https://gis-public.sandiegocounty.gov/arcgis/rest/services/sdep_warehouse/ADDRAPN/MapServer/0/query";

export const intake = z.object({
  apn: z.string().trim().regex(/^(?:\d{10}|\d{3}-\d{3}-\d{2}-\d{2})$/)
    .transform((value) => value.replaceAll("-", "")),
  email: z.email().trim().max(254),
  relationship: z.enum(["owner", "buyer", "representative"]),
  goal: z.string().trim().min(10).max(500),
  deadline: z.union([z.literal(""), z.iso.date()]).optional(),
});

export async function resolveCityParcel(apn: string) {
  if (!/^\d{10}$/.test(apn)) throw new Error("Invalid parcel number");
  const query = new URLSearchParams({
    where: `APN='${apn}'`,
    outFields: "APN,ADDRJUR,ADDRNMBR,ADDRPDIR,ADDRNAME,ADDRSFX,ADDRPOSTD",
    returnGeometry: "false",
    f: "json",
  });
  const response = await fetch(`${parcelLayer}?${query}`, {
    cache: "no-store",
    signal: AbortSignal.timeout(25000),
  });
  if (!response.ok) throw new Error("Parcel lookup unavailable");
  const data = await response.json();
  if (!Array.isArray(data.features) || data.exceededTransferLimit) {
    throw new Error("Incomplete parcel lookup");
  }

  const cityAddresses = data.features
    .map((feature: { attributes: Record<string, unknown> }) => feature.attributes)
    .filter((row: Record<string, unknown>) =>
      row.APN === apn && ["SD", "SAN DIEGO"].includes(String(row.ADDRJUR).trim().toUpperCase()),
    )
    .map((row: Record<string, unknown>) =>
      [row.ADDRNMBR, row.ADDRPDIR, row.ADDRNAME, row.ADDRSFX, row.ADDRPOSTD]
        .map((part) => String(part ?? "").trim()).filter(Boolean).join(" "),
    )
    .filter(Boolean);
  return [...new Set<string>(cityAddresses)].sort();
}

export async function recordQualifiedAddress(
  submission: z.infer<typeof intake>,
  addresses: string[],
  token: string,
  namespace: "production" | "verification",
) {
  const pathname = `adu-screening/${namespace}/${submission.apn}.json`;
  try {
    await put(pathname, JSON.stringify({
      ...submission,
      addresses,
      source: "/san-diego-adu-lot-screening",
      receivedAt: new Date().toISOString(),
    }), {
      token,
      access: "private",
      addRandomSuffix: false,
      allowOverwrite: false,
      contentType: "application/json",
    });
    return "created";
  } catch (error) {
    // The storage service arbitrates simultaneous writes. A failed write only
    // counts as a repeat when the exact parcel record can be found.
    try {
      const existing = await head(pathname, { token });
      if (existing.pathname === pathname) return "duplicate";
    } catch {
      throw error;
    }
    throw error;
  }
}
