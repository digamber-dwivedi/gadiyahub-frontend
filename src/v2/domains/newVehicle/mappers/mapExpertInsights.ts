/**
 * @file mapExpertInsights.ts
 * @description Maps Blog Microservice response → V2ExpertData.
 *
 * Runs on: SERVER
 * Input:   BlogPreviewData (raw from blog microservice's preview-by-entity endpoint)
 * Output:  V2ExpertData — used by the ExpertsInsights component
 *
 * The Blog Microservice is separate from the newVehicle microservice.
 * This mapper bridges the two for the model detail page.
 */

import type { BlogPreviewData } from "@/api-client/blog/preview-by-entity/types";
import type { V2ExpertData } from "../types/model.types";

/**
 * Maps the blog preview API response into V2ExpertData.
 *
 * @param raw - Raw BlogPreviewData from fetchBlogPreview(); may be null if fetch failed
 * @returns   V2ExpertData (tabs + firstSection), or undefined if no data
 */
export function mapExpertInsights(
  raw: BlogPreviewData | null
): V2ExpertData | undefined {
  // Return undefined instead of null so the client component can safely skip rendering
  if (!raw) return undefined;

  return {
    contentId: raw.contentId ?? "",
    entityType: raw.entityType ?? 0,
    entityId: raw.entityId ?? 0,
    // Preserve tab order from API (already sorted by displayOrder server-side)
    tabs: (raw.tabs ?? []).map((tab) => ({
      sectionId: tab.sectionId,
      title: tab.title,
      slug: tab.slug,
      displayOrder: tab.displayOrder,
    })),
    firstSection: raw.firstSection
      ? {
          id: raw.firstSection.id,
          title: raw.firstSection.title,
          slug: raw.firstSection.slug,
          body: raw.firstSection.body,
          displayOrder: raw.firstSection.displayOrder,
        }
      : null,
  };
}
