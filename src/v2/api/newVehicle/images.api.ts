/**
 * @file images.api.ts
 * @description Server-side fetch wrapper for the model images endpoint.
 *
 * Runs on: SERVER only.
 * Endpoint: GET /api/panel/model-image/{slug}/all-images-by-slug-v2
 *
 * Returns all image groups — exterior, interior, color, 360°, special features —
 * plus the model name, thumbnail, description, and price range used by the
 * images page header card.
 */

import type { VehicleImages } from "@/api-client/new-vehicle/models/types";

interface ApiEnvelope<T> {
  succeeded: boolean;
  data: T | null;
  message: string[];
}

/**
 * Fetches the images-v2 aggregate for a model slug.
 *
 * @param slug - Model slug, e.g. "suv-cars-kia-seltos"
 * @returns    Raw `VehicleImages` DTO, or `null` if the request fails.
 */
export async function fetchModelImages(slug: string): Promise<VehicleImages | null> {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (!base || !slug) return null;

  try {
    const url = `${base}/api/panel/website/${encodeURIComponent(slug)}/model-images`;

    const res = await fetch(url, {
      next: { revalidate: 300 },
    });

    if (!res.ok) return null;

    const json: ApiEnvelope<VehicleImages> = await res.json();
    return json.succeeded ? (json.data ?? null) : null;
  } catch {
    return null;
  }
}
