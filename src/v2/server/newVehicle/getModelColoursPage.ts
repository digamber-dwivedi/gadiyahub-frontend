/**
 * @file getModelColoursPage.ts
 * @description SSR data loader for the model /colours route.
 *
 * Runs on: SERVER only.
 *
 * Pipeline:
 *   route slug → fetchModelColours → mapSwatches / mapAlternatives /
 *                mapGalleryImages / mapColourCompareRows / mapColourSeo
 *              → V2ColoursPageData (rendered by ModelColoursPageV2)
 */

import { fetchModelColours } from "@/v2/api/newVehicle/modelColours.api";
import {
  mapAlternatives,
  mapColourCompareRows,
  mapColourSeo,
  mapGalleryImages,
  mapSwatches,
} from "@/v2/domains/newVehicle/mappers/mapModelColours";
import type { V2ColoursPageData } from "@/v2/domains/newVehicle/types/colours.types";

export type { V2ColoursPageData };

export interface GetModelColoursPageInput {
  /** Model slug from route, e.g. "hatch-back-maruti-suzuki-alto-k10" */
  slug: string;
}

/**
 * Fetches and maps all data required to render the model colours page.
 *
 * @param input - Route context (slug)
 * @returns     `V2ColoursPageData` — or `null` if the API is unreachable
 */
export async function getModelColoursPage(
  input: GetModelColoursPageInput
): Promise<V2ColoursPageData | null> {
  const rawData = await fetchModelColours(input.slug);
  if (!rawData) return null;

  const modelName = rawData.header?.modelName?.trim() || "Vehicle";

  return {
    header: rawData.header,
    modelName,
    description: rawData.header?.description?.trim() || "",
    swatches: mapSwatches(rawData.images?.colorImages, modelName),
    alternatives: mapAlternatives(rawData.alternatives),
    // Both exterior and interior images are now resolved to absolute URLs
    exteriorImages: mapGalleryImages(
      rawData.images?.exteriorImages,
      modelName,
      "exterior"
    ),
    interiorImages: mapGalleryImages(
      rawData.images?.interiorImages,
      modelName,
      "interior"
    ),
    faqs: rawData.faqs ?? [],
    // New fields from updated API response
    compareRows: mapColourCompareRows(rawData.compareSection),
    seo: mapColourSeo(rawData.seo, modelName),
  };
}
