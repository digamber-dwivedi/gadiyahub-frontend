/**
 * @file modelSpecs.api.ts
 * @description Server-side API wrapper for the model specifications endpoint.
 *
 * Runs on: SERVER only — never import this in client components.
 * Endpoint: GET /api/panel/website/model-specs?Slug={slug}
 */

import type { ModelSpecsApiResponse } from "@/v2/domains/newVehicle/types/specs.types";

interface ApiEnvelope<T> {
  succeeded: boolean;
  data: T | null;
  message: string[];
}

/**
 * Fetches the model specifications aggregate from the newVehicle microservice.
 *
 * @param slug - Model slug, e.g. "suv-cars-hyundai-creta"
 * @returns    Raw `ModelSpecsApiResponse` DTO, or `null` if the request fails.
 */
export async function fetchModelSpecs(
  slug: string
): Promise<ModelSpecsApiResponse | null> {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (!base || !slug) return null;

  try {
    const url = new URL(`${base}/api/panel/website/model-specs`);
    url.searchParams.set("Slug", slug);

    const res = await fetch(url.toString(), {
      // ISR: revalidate every 5 minutes so data stays fresh without full re-render
      next: { revalidate: 300 },
    });

    if (!res.ok) return null;

    const json: ApiEnvelope<ModelSpecsApiResponse> = await res.json();
    return json.succeeded ? (json.data ?? null) : null;
  } catch {
    // Fail silently — caller handles null (e.g. shows error UI)
    return null;
  }
}
