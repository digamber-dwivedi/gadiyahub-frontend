/**
 * @file index.ts
 * @description Composes all V2 sub-mappers into a single `mapToV2ModelDetail` function.
 *
 * Runs on: SERVER (called by getModelPage.ts)
 * Input:   WebsiteModelDetail (raw API DTO)
 * Output:  V2ModelDetail (fully mapped UI model)
 *
 * Each sub-mapper handles one domain area (gallery, variants, etc.)
 * keeping this file thin and easy to follow.
 */

import type { WebsiteModelDetail } from "@/api-client/new-vehicle/website-model/types";
import type { V2ModelDetail } from "../types/model.types";
import { mapBasicInfo, mapContent, mapFaqs, mapMeta, mapPricing, mapSpecifications } from "./mapModel";
import { mapGallery } from "./mapGallery";
import { mapFeatures } from "./mapColors";
import { mapVariants } from "./mapVariants";
import { mapCompareData, mapRecommendedModels, mapSimilarModels, mapVehicleSliderItems } from "./mapRecommended";

/**
 * Master mapper: transforms a raw `WebsiteModelDetail` API DTO into a
 * fully resolved `V2ModelDetail` object ready for the UI.
 *
 * @param dto          - Raw response from the newVehicle aggregate endpoint
 * @param categorySlug - Route category (e.g. "cars", "bikes-and-scooty")
 * @param stateId      - State for price localisation
 */
export function mapToV2ModelDetail(
  dto: WebsiteModelDetail,
  categorySlug: string,
  stateId: number
): V2ModelDetail {
  // Resolve model name first — used as alt-text fallback across all image mappers
  const modelName = dto.name?.trim() || "Vehicle";

  return {
    basicInfo: mapBasicInfo(dto, categorySlug),
    content: mapContent(dto),
    pricing: mapPricing(dto.minPrice, dto.maxPrice),
    images: mapGallery(dto, modelName),
    features: mapFeatures(dto, modelName),
    specifications: mapSpecifications(dto),
    variants: mapVariants(dto),
    cityPriceRangeItems: (dto.cityPriceRangeItems || []).map((item) => ({
      cityName: item.cityName,
      priceRange: item.priceRange,
    })),
    similarModels: mapSimilarModels(dto),
    compareData: mapCompareData(dto),
    recommendedModels: mapRecommendedModels(dto),
    electricVehicles: mapVehicleSliderItems(dto.electricVehicles || [], categorySlug),
    hybridVehicles: mapVehicleSliderItems(dto.hybridVehicles || [], categorySlug),
    faqs: mapFaqs(dto),
    meta: mapMeta(dto, modelName),
  };
}

// Re-export individual mappers for selective use if needed
export { mapExpertInsights } from "./mapExpertInsights";
