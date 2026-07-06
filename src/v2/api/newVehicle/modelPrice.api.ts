/**
 * @file modelPrice.api.ts
 * @description Server-side API wrapper for the model price endpoint.
 *
 * Runs on: SERVER only — never import this in client components.
 * Endpoint: GET /api/panel/website/model-price?Slug={slug}
 */

import type { ModelPriceApiResponse } from "@/v2/domains/newVehicle/types/price.types";

interface ApiEnvelope<T> {
  succeeded: boolean;
  data: T | null;
  message: string[];
}

/**
 * Fetches the model price aggregate from the newVehicle microservice.
 *
 * @param slug - Model slug, e.g. "compact-suv-cars-maruti-suzuki-brezza"
 * @returns    Raw `ModelPriceApiResponse` DTO, or `null` if the request fails.
 */
export async function fetchModelPrice(
  slug: string,
): Promise<ModelPriceApiResponse | null> {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (!base || !slug) return null;

  try {
    const url = new URL(`${base}/api/panel/website/model-price`);
    url.searchParams.set("Slug", slug);
    // Default state/city for initial SSR load (Delhi, as specified)
    url.searchParams.set("StateId", "10");
    url.searchParams.set("CityId", "6358");

    const res = await fetch(url.toString(), {
      // ISR: revalidate every 5 minutes so data stays fresh without full re-render
      next: { revalidate: 300 },
    });

    if (!res.ok) return null;

    const json: ApiEnvelope<ModelPriceApiResponse> = await res.json();
    return json.succeeded ? (json.data ?? null) : null;
  } catch {
    // Fail silently — caller handles null (e.g. shows error UI)
    return null;
  }
}
