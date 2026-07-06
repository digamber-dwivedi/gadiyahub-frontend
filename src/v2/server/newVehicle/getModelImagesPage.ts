/**
 * @file getModelImagesPage.ts
 * @description SSR data loader for the model /images route.
 *
 * Runs on: SERVER only.
 *
 * Uses the dedicated images-v2 endpoint (not the model-detail aggregate) because:
 * - It returns actual 360° frame arrays (model-detail only has a boolean flag)
 * - It includes thumbnail, priceRange, and description for the header card
 * - It is the same data source as the legacy RTK Query call in AllImagesMock
 */

import { fetchModelImages } from "@/v2/api/newVehicle/images.api";
import { mapImagesV2ApiResponse } from "@/v2/domains/newVehicle/mappers/mapGallery";
import type { V2ImagesPageData } from "@/v2/domains/newVehicle/mappers/mapGallery";

export type { V2ImagesPageData };

export interface GetModelImagesPageInput {
  slug: string;
}

/**
 * Fetches and maps all data required by the model images page.
 *
 * @returns `V2ImagesPageData` — or `null` if the images API is unreachable.
 */
export async function getModelImagesPage(
  input: GetModelImagesPageInput
): Promise<V2ImagesPageData | null> {
  const rawData = await fetchModelImages(input.slug);
  if (!rawData) return null;
  return mapImagesV2ApiResponse(rawData);
}
