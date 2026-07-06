/**
 * @file modelColours.api.ts
 * @description Server-side API wrapper for the model colours endpoint.
 *
 * Runs on: SERVER only — never import this in client components.
 * Endpoint: GET /api/panel/website/model-color?Slug={slug}
 */

import type { ModelColoursApiResponse } from "@/v2/domains/newVehicle/types/colours.types";

interface ApiEnvelope<T> {
  succeeded: boolean;
  data: T | null;
  message: string[];
}

/**
 * Fetches the model colour aggregate from the newVehicle microservice.
 *
 * @param slug - Model slug, e.g. "hatch-back-maruti-suzuki-alto-k10"
 * @returns    Raw `ModelColoursApiResponse` DTO, or `null` if the request fails.
 */
export async function fetchModelColours(
  slug: string
): Promise<ModelColoursApiResponse | null> {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (!base || !slug) return null;

  try {
    const url = new URL(`${base}/api/panel/website/model-color`);
    url.searchParams.set("Slug", slug);

    const res = await fetch(url.toString(), {
      // ISR: keep aligned with modelSpecs.api.ts
      next: { revalidate: 300 },
    });

    if (!res.ok) return null;

    const json: ApiEnvelope<ModelColoursApiResponse> = await res.json();
    return json.succeeded ? (json.data ?? null) : null;
  } catch {
    // Fail silently — caller renders an error UI on null.
    return null;
  }
}
