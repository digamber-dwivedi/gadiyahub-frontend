/**
 * @file webModel.api.ts
 * @description Server-side API wrapper for the **New Vehicle Microservice**.
 *
 * Runs on: SERVER only — never import this in client components.
 * Microservice: newVehicle
 * Base path: /api/panel/website/model-detail
 *
 * Why server-side? We avoid Redux / RTK Query in SSR.
 * fetch() with Next.js `next.revalidate` gives us built-in ISR caching.
 */

import type { WebsiteModelDetail } from "@/api-client/new-vehicle/website-model/types";

/** Wrapper for the raw API response envelope */
interface ApiEnvelope<T> {
  succeeded: boolean;
  data: T | null;
  message: string[];
}

/**
 * Fetches the full model detail aggregate from the newVehicle microservice.
 *
 * @param slug    - Model slug, e.g. "suv-cars-kia-seltos"
 * @param stateId - State ID used for price localisation (default: 10)
 * @returns       Raw `WebsiteModelDetail` DTO, or `null` if the request fails.
 */
export async function fetchWebModelDetail(
  slug: string,
  stateId: number
): Promise<WebsiteModelDetail | null> {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (!base || !slug) return null;

  try {
    const url = new URL(`${base}/api/panel/website/model-detail`);
    url.searchParams.set("Slug", slug);
    url.searchParams.set("StateId", String(stateId));

    const res = await fetch(url.toString(), {
      // ISR: revalidate every 5 minutes so data stays fresh without full re-render
      next: { revalidate: 300 },
    });

    if (!res.ok) return null;

    const json: ApiEnvelope<WebsiteModelDetail> = await res.json();
    return json.succeeded ? (json.data ?? null) : null;
  } catch {
    // Fail silently — caller handles null (e.g. shows error UI)
    return null;
  }
}
