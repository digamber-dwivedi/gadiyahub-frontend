/**
 * @file getVariantDetailPage.ts
 * @description SERVER SIDE DATA ORCHESTRATOR for the Variant Detail page (V2).
 *
 * Runs on: SERVER only — never import this in client components.
 *
 * Flow:
 *   page.tsx params
 *     → getVariantDetailPage()
 *       → fetchVariantDetail()   [newVehicle microservice]
 *       → map raw DTO → V2VariantDetailPageData
 *     → V2VariantDetailPageData (props for VariantDetailPageV2 client component)
 */

import { fetchVariantDetail } from "@/v2/api/newVehicle/variantDetail.api";
import { MODEL_IMAGE_BASE_URL } from "@/screen/model-detailsV2/data/constants";
import type {
  V2VariantDetailPageData,
  VariantDetailApiData,
  VariantDetailSpecGroup,
} from "@/v2/domains/newVehicle/types/variantDetail.types";

export interface GetVariantDetailPageInput {
  /** Variant slug from route (e.g. "hyundai-i20-era-petrol-mt-1") */
  variantSlug: string;
  /** Model slug from route (e.g. "hatch-back-hyundai-i20") */
  modelSlug: string;
  /** Category slug from route (e.g. "hatch-back") */
  category: string;
  /**
   * State ID for price localisation.
   * Defaults to 10 (Delhi) when not provided.
   */
  stateId?: number;
}

/** Prepend CDN base URL to a relative image path */
function buildImageUrl(imagePath: string): string {
  if (!imagePath) return "";
  if (imagePath.startsWith("http")) return imagePath;
  return `${MODEL_IMAGE_BASE_URL}/${imagePath.replace(/^\//, "")}`;
}

/** Transform raw specifications array to Record<groupName, SpecItem[]> for SpecificationTabs */
function mapSpecificationTabsData(
  specs: VariantDetailSpecGroup[],
): Record<string, Array<{ subAttributeName: string; value: string }>> {
  return specs.reduce<
    Record<string, Array<{ subAttributeName: string; value: string }>>
  >((acc, group) => {
    acc[group.groupName] = (group.items || []).map((item) => ({
      subAttributeName: item.label?.trim() || "",
      value: item.value?.trim() || "",
    }));
    return acc;
  }, {});
}

/**
 * Fetches and maps all data required to render the variant detail page.
 *
 * @param input - Route context (variantSlug, modelSlug, category, optional stateId)
 * @returns     V2VariantDetailPageData — null if API is unreachable
 */
export async function getVariantDetailPage(
  input: GetVariantDetailPageInput,
): Promise<V2VariantDetailPageData | null> {
  const { variantSlug, modelSlug, category } = input;

  const stateId =
    typeof input.stateId === "number" && input.stateId > 0
      ? input.stateId
      : 10;

  const raw: VariantDetailApiData | null = await fetchVariantDetail(
    variantSlug,
    stateId,
  );

  if (!raw) return null;

  // ── Map core variant detail ────────────────────────────────────────
  const variantDetail = {
    modelName: raw.modelName?.trim() || "",
    modelSlug: raw.modelSlug?.trim() || modelSlug,
    variantName: raw.variantName?.trim() || "",
    variantSlug: raw.variantSlug?.trim() || variantSlug,
    fuelType: raw.fuelType?.trim() || "",
    transmission: raw.transmission?.trim() || "",
    price: raw.price?.trim() || "",
    priceValue: Number(raw.priceValue) || 0,
    emi: raw.emi?.trim() || "",
    thumbnail: raw.thumbnail ? buildImageUrl(raw.thumbnail) : "",
    priceBreakdown: {
      exShowroom: Number(raw.priceBreakdown?.exShowroom) || 0,
      rto: Number(raw.priceBreakdown?.rto) || 0,
      insurance: Number(raw.priceBreakdown?.insurance) || 0,
      tcs: Number(raw.priceBreakdown?.tcs) || 0,
      fastTag: Number(raw.priceBreakdown?.fastTag) || 0,
      total: Number(raw.priceBreakdown?.total) || 0,
      exShowroomFormatted: raw.priceBreakdown?.exShowroomFormatted || "",
      rtoFormatted: raw.priceBreakdown?.rtoFormatted || "",
      insuranceFormatted: raw.priceBreakdown?.insuranceFormatted || "",
      tcsFormatted:
        raw.priceBreakdown?.tcsFormatted === "N/A"
          ? "N/A"
          : raw.priceBreakdown?.tcsFormatted || "N/A",
      fastTagFormatted: raw.priceBreakdown?.fastTagFormatted || "",
      totalFormatted: raw.priceBreakdown?.totalFormatted || "",
    },
    keySpecifications: (raw.keySpecifications || []).map((group) => ({
      attributeName: group.attributeName?.trim() || "",
      itemCount: Number(group.itemCount) || 0,
      items: (group.items || []).map((item) => ({
        key: item.key?.trim() || "",
        value: item.value?.trim() || "",
      })),
    })),
    compareVariants: (raw.compareVariants || []).map((v) => ({
      id: v.id,
      variantName: v.variantName?.trim() || "",
      slug: v.slug?.trim() || "",
      fuelType: v.fuelType?.trim() || "",
      transmission: v.transmission?.trim() || "",
      priceValue: Number(v.priceValue) || 0,
      price: v.price?.trim() || "",
      isSelected: v.isSelected ?? false,
    })),
    availableFuelTypes: Array.isArray(raw.availableFuelTypes)
      ? raw.availableFuelTypes
      : [],
    popularVehicles: (raw.popularVehicles || []).map((v) => ({
      id: v.id,
      name: v.name?.trim() || "",
      slug: v.slug?.trim() || "",
      image: v.image ? buildImageUrl(v.image) : "",
      priceRange: v.priceRange?.trim() || "",
    })),
    faqs: (raw.faqs || []).map((faq) => ({
      question: faq.question?.trim() || "",
      answerHtml: faq.answer || "",
    })),
  };

  // ── Pre-compute component data SERVER-SIDE ─────────────────────────
  const preMapped = {
    galleryData: {
      exteriorImages: (raw.exteriorImages || []).map((img) => ({
        imagePath: buildImageUrl(img.imagePath),
        altText: img.altText || null,
      })),
      interiorImages: (raw.interiorImages || []).map((img) => ({
        imagePath: buildImageUrl(img.imagePath),
        altText: img.altText || null,
      })),
      colorImages: [] as never[],
    },
    specificationTabsData: mapSpecificationTabsData(raw.specifications || []),
  };

  return {
    variantDetail,
    routeContext: { variantSlug, modelSlug, category, stateId },
    preMapped,
  };
}
