/**
 * @file getModelPage.ts
 * @description SERVER SIDE DATA ORCHESTRATOR for the Model Detail page (V2).
 *
 * Runs on: SERVER only — this is a Next.js Server Component data function.
 * Must never be imported by client components.
 *
 * Why SSR instead of client fetching?
 * - Eliminates loading spinners for above-the-fold content (LCP improvement)
 * - Enables proper SEO: HTML is pre-rendered with real data on first byte
 * - Avoids Redux/RTK Query on the server (which requires a Redux Provider)
 *
 * Why NOT use Redux here?
 * - Redux is a client-side singleton; instantiating it server-side per-request
 *   is complex and error-prone in Next.js App Router
 * - Plain fetch() with Next.js cache directives gives us ISR for free
 *
 * Flow:
 *   page.tsx params
 *     → getModelPage()
 *       → fetchWebModelDetail()  [newVehicle microservice]
 *       → fetchBlogPreview()     [blog microservice]
 *       → mapToV2ModelDetail()   [V2 mapper]
 *       → mapExpertInsights()    [V2 mapper]
 *     → V2ModelPageData (props for ModelDetailPageV2 client component)
 */

import { fetchWebModelDetail } from "@/v2/api/newVehicle/webModel.api";
import { fetchBlogPreview } from "@/v2/api/blog/blogPreview.api";
import {
  mapToV2ModelDetail,
  mapExpertInsights,
} from "@/v2/domains/newVehicle/mappers";
import {
  mapWebsiteModelDetail,
  mapToModelDetailsCardData,
  mapToVehicleGalleryData,
  mapToVariantListItems,
  mapToColorOptions,
  mapToRecommendedVehicles,
} from "@/screen/model-detailsV2/data/mappers";
import {
  DEFAULT_MODEL_STATE_ID,
  MODEL_IMAGE_BASE_URL,
} from "@/screen/model-detailsV2/data/constants";
import type { V2ModelPageData } from "@/v2/domains/newVehicle/types/model.types";

/** Input accepted by getModelPage — derived from Next.js route params */
export interface GetModelPageInput {
  /** Model slug from route (e.g. "suv-cars-kia-seltos") */
  slug: string;
  /** Category slug from route (e.g. "cars") */
  category: string;
  /**
   * State ID for price localisation.
   * If omitted or 0, falls back to DEFAULT_MODEL_STATE_ID (10).
   */
  stateId?: number;
}

/**
 * Fetches and maps all data required to render the model detail page.
 *
 * Both API calls run in parallel via Promise.allSettled so a blog failure
 * never prevents the main model data from rendering.
 *
 * @param input - Route context (slug, category, optional stateId)
 * @returns     V2ModelPageData — null fields indicate fetch failures
 */
export async function getModelPage(
  input: GetModelPageInput,
): Promise<V2ModelPageData | null> {
  const { slug, category } = input;

  // Resolve stateId: default to 10 (Delhi) when not provided by user location
  const stateId =
    typeof input.stateId === "number" && input.stateId > 0
      ? input.stateId
      : DEFAULT_MODEL_STATE_ID;

  // ── Parallel fetch: both microservices hit simultaneously ──────────
  const [modelResult, blogResult] = await Promise.allSettled([
    fetchWebModelDetail(slug, stateId), // newVehicle microservice
    fetchBlogPreview(2, 1), // blog microservice (entityId 69 — see note in blogPreview.api.ts)
  ]);

  // If the main model fetch failed, we cannot render the page
  const rawModel =
    modelResult.status === "fulfilled" ? modelResult.value : null;

  if (!rawModel) return null;

  // Blog failure is non-fatal — expert insights section will just be hidden
  const rawBlog = blogResult.status === "fulfilled" ? blogResult.value : null;
  // ── Map API DTOs → V2 UI models ────────────────────────────────────
  const modelDetail = mapToV2ModelDetail(rawModel, category, stateId);
  const expertData = mapExpertInsights(rawBlog);
  // ── Pre-compute per-component data SERVER-SIDE ──────────────────────
  // This avoids importing mappers in the "use client" ModelDetailPageV2 component,
  // which caused: TypeError: Cannot read properties of undefined (reading 'call')
  // at react-server-dom-webpack-client (webpack module factory not initialized).
  const mappingContext = {
    categorySlug: category,
    stateId,
    imageBaseUrl: MODEL_IMAGE_BASE_URL,
  };
  const modelUIModel = mapWebsiteModelDetail(rawModel, mappingContext);

  const buildSliderItems = (
    items: Array<{ slug: string; name: string; imagePath: string; minPrice: number; maxPrice: number; emiStart: number }>,
  ) =>
    items.map((v) => ({
      slug: v.slug,
      name: v.name,
      categoryName: category,
      imagePath: v.imagePath
        ? `${MODEL_IMAGE_BASE_URL}/${v.imagePath.replace(/^\//, "")}`
        : "",
      minPrice: v.minPrice || 0,
      maxPrice: v.maxPrice || 0,
      emi_StartFrom: v.emiStart || 0,
    }));

  const preMapped = {
    modelUIModel,
    galleryData: mapToVehicleGalleryData(modelUIModel),
    cardData: mapToModelDetailsCardData(modelUIModel),
    variants: mapToVariantListItems(modelUIModel),
    colors: mapToColorOptions(modelUIModel),
    recommendedVehicles: mapToRecommendedVehicles(modelUIModel),
    electricVehicles: buildSliderItems(rawModel.electricVehicles || []),
    hybridVehicles: buildSliderItems(rawModel.hybridVehicles || []),
    cityPriceRangeItems: (rawModel.cityPriceRangeItems || []).map((item) => ({
      cityName: item.cityName,
      priceRange: item.priceRange,
    })),
  };

  return {
    modelDetail,
    expertData,
    routeContext: { slug, category, stateId },
    preMapped,
  };
}
