/**
 * @file variantDetail.api.ts
 * @description Server-side API wrapper for the variant detail endpoint.
 *
 * Runs on: SERVER only — never import this in client components.
 * Endpoint: GET /api/panel/website/variant-list?Slug={variantSlug}&StateId={stateId}
 */

import type { VariantDetailApiData } from "@/v2/domains/newVehicle/types/variantDetail.types";

interface ApiEnvelope<T> {
  succeeded: boolean;
  data: T | null;
  message: string[];
}

/**
 * Fetches variant detail from the newVehicle microservice.
 *
 * @param variantSlug - Variant slug, e.g. "hyundai-i20-era-petrol-mt-1"
 * @param stateId     - State ID for price localisation (default: 10)
 * @returns Raw `VariantDetailApiData` DTO, or `null` if the request fails.
 */
export async function fetchVariantDetail(
  variantSlug: string,
  stateId: number = 10,
): Promise<VariantDetailApiData | null> {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (!base || !variantSlug) return null;

  try {
    const url = new URL(`${base}/api/panel/website/variant-detail`);
    url.searchParams.set("Slug", variantSlug);
    url.searchParams.set("StateId", String(stateId));

    const res = await fetch(url.toString(), {
      // ISR: revalidate every 5 minutes so data stays fresh
      next: { revalidate: 300 },
    });

    if (!res.ok) return null;

    const json: ApiEnvelope<VariantDetailApiData> = await res.json();
    return json.succeeded ? (json.data ?? null) : null;
  } catch {
    return null;
  }
}
