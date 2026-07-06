/**
 * @file blogPreview.api.ts
 * @description Server-side API wrapper for the **Blog Microservice**.
 *
 * Runs on: SERVER only — never import in client components.
 * Microservice: blog
 * Base path: /api/blog/web/preview-by-entity
 *
 * Used to power the "Expert Insights" section on the model detail page.
 * entityType 1 = vehicle model.
 */

import type { BlogPreviewData } from "@/api-client/blog/preview-by-entity/types";

interface ApiEnvelope<T> {
  succeeded: boolean;
  data: T | null;
}

/**
 * Fetches blog expert-preview content for a vehicle entity.
 *
 * @param entityId   - The entity ID (currently fixed to 69 — see note below)
 * @param entityType - Entity type: 1 = vehicle model
 * @returns          `BlogPreviewData` or `null` on failure
 *
 * NOTE: entityId is hardcoded to 69 until the API exposes per-model entity IDs.
 * Replace with dynamic `modelDetail.id` once the backend provides the mapping.
 */
export async function fetchBlogPreview(
  entityId: number,
  entityType: number = 1
): Promise<BlogPreviewData | null> {
  const base = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (!base) return null;

  try {
    const url = new URL(`${base}/api/blog/web/preview-by-entity`);
    url.searchParams.set("entityType", String(entityType));
    url.searchParams.set("entityId", String(entityId));

    const res = await fetch(url.toString(), {
      // Blog content changes less often — cache for 10 minutes
      next: { revalidate: 600 },
    });

    if (!res.ok) return null;

    const json: ApiEnvelope<BlogPreviewData> = await res.json();
    return json.succeeded ? (json.data ?? null) : null;
  } catch {
    return null;
  }
}
