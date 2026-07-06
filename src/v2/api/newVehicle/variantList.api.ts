/**
 * @file variantList.api.ts
 * @description Server-side API wrapper for the variant list endpoint.
 *
 * Runs on: SERVER only — never import this in client components.
 * Endpoint: GET /api/panel/website/variant-list?Slug={slug}
 */

import type { VariantListApiResponse } from "@/v2/domains/newVehicle/types/variants.types";

interface ApiEnvelope<T> {
  succeeded: boolean;
  data: T | null;
  message: string[];
}

/**
 * Fetches the variant list aggregate from the newVehicle microservice.
 *
 * @param slug - Model slug, e.g. "suv-maruti-suzuki-grand-vitara"
 * @returns    Raw `VariantListApiResponse` DTO, or `null` if the request fails.
 */
export async function fetchVariantList(
  slug: string
): Promise<VariantListApiResponse | null> {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (!base || !slug) return null;

  try {
    const url = new URL(`${base}/api/panel/website/variant-list`);
    url.searchParams.set("Slug", slug);

    const res = await fetch(url.toString(), {
      // ISR: revalidate every 5 minutes so data stays fresh without full re-render
      next: { revalidate: 300 },
    });

    if (!res.ok) return null;

    const json: ApiEnvelope<VariantListApiResponse> = await res.json();
    return json.succeeded ? (json.data ?? null) : null;
  } catch {
    // Fail silently — caller handles null (e.g. shows error UI)
    return null;
  }
}
