/**
 * @file mapRecommended.ts
 * @description Maps API DTO → V2 similar, compare, and recommended vehicle data.
 *
 * Runs on: SERVER
 * Input:   similarModels, compareModels, recommendedModels arrays from WebsiteModelDetail
 * Output:  V2SimilarModel[], V2CompareData, V2RecommendedModel[]
 *
 * Used by: SimilarVehicles, ModelCompareSection, RecommendedVehicles components.
 */

import type {
  WebsiteCompareModelItem,
  WebsiteModelDetail,
  WebsiteRecommendedModel,
  WebsiteSimilarModel,
} from "@/api-client/new-vehicle/website-model/types";
import type {
  V2CompareData,
  V2CompareItem,
  V2Image,
  V2Pricing,
  V2RecommendedModel,
  V2SimilarModel,
  V2SpecificationItem,
  V2VehicleSliderItem,
} from "../types/model.types";

/* ─── Shared helpers ───────────────────────────────────────────── */

const IMAGE_BASE =
  "https://gadiyadekho-media.s3.ap-south-1.amazonaws.com/Web-Media/Images/new-vehicle";

function buildUrl(path: string): string {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${IMAGE_BASE}/${path.replace(/^\//, "")}`;
}

const safeNum = (v: unknown): number | null => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : null;
};

const formatPrice = (value: number | null): string => {
  if (!value) return "Ask Price";
  if (value >= 100_000) return `₹${(value / 100_000).toFixed(2)} L`;
  return `₹${value.toLocaleString("en-IN")}`;
};

function mapPricing(min: unknown, max: unknown): V2Pricing {
  const minN = safeNum(min);
  const maxN = safeNum(max);
  const fMin = formatPrice(minN);
  const fMax = formatPrice(maxN);
  const range =
    minN && maxN ? `${fMin} – ${fMax}` : minN ? fMin : maxN ? fMax : "Ask Price";
  return {
    min: minN, max: maxN,
    formattedMin: fMin, formattedMax: fMax,
    formattedRange: range, hasPrice: !!(minN || maxN),
  };
}

function mapThumbImage(imagePath: string, name: string): V2Image | null {
  const path = imagePath?.trim();
  if (!path) return null;
  return { src: buildUrl(path), rawPath: path, alt: name };
}

/* ─── Similar models ───────────────────────────────────────────── */

/**
 * Maps similar vehicle cards (shown in the "Similar Vehicles" section).
 * Each card shows name, price range, key features, and fuel/transmission tags.
 */
export function mapSimilarModels(dto: WebsiteModelDetail): V2SimilarModel[] {
  return (dto.similarModels || []).map((m: WebsiteSimilarModel): V2SimilarModel => ({
    id: Number(m.id) || 0,
    name: m.name?.trim() || "Vehicle",
    slug: m.slug?.trim() || "",
    image: mapThumbImage(m.imagePath, m.name),
    pricing: mapPricing(m.minPrice, m.maxPrice),
    transmissions: Array.isArray(m.transmissions) ? m.transmissions : [],
    fuelTypes: Array.isArray(m.fuelTypes) ? m.fuelTypes : [],
    keyFeatures: (m.keyFeatures || []).map((f, i): V2SpecificationItem => ({
      key: `feat-${i}`,
      label: f.key?.trim() || "",
      value: f.value?.trim() || "",
      isAvailable: null,
    })),
  }));
}

/* ─── Compare models ───────────────────────────────────────────── */

function mapCompareItem(
  item: WebsiteCompareModelItem | WebsiteRecommendedModel
): V2CompareItem {
  const emi = safeNum((item as WebsiteCompareModelItem).emiStart);
  return {
    id: Number(item.id) || 0,
    name: item.name?.trim() || "Vehicle",
    slug: item.slug?.trim() || "",
    variantSlug: (item as WebsiteCompareModelItem).variantSlug?.trim() || "",
    image: mapThumbImage(item.imagePath, item.name),
    pricing: mapPricing(item.minPrice, item.maxPrice),
    emiStart: emi,
    formattedEmiStart: emi
      ? `EMI : ₹${Math.round(emi).toLocaleString("en-IN")}/Mo`
      : "EMI : N/A",
  };
}

/**
 * Maps compare model pairs from the new compareSection structure.
 * baseModel becomes `current` for every pair; each compareModels entry is the `competitor`.
 */
export function mapCompareData(dto: WebsiteModelDetail): V2CompareData {
  const section = dto.compareSection;
  if (!section?.baseModel || !section?.compareModels?.length) {
    return { items: [], hasCompareData: false };
  }
  const items = section.compareModels.map((competitor) => ({
    current: mapCompareItem(section.baseModel),
    competitor: mapCompareItem(competitor),
  }));
  return { items, hasCompareData: items.length > 0 };
}

/**
 * Maps electricVehicles / hybridVehicles arrays to the shared V2VehicleSliderItem shape.
 * Used by ElectricVehicleSlider and HybridVehicles via preMapped.
 */
export function mapVehicleSliderItems(
  items: WebsiteCompareModelItem[],
  categoryName: string
): V2VehicleSliderItem[] {
  return (items || []).map((item) => ({
    slug: item.slug?.trim() || "",
    name: item.name?.trim() || "Vehicle",
    categoryName,
    imagePath: buildUrl(item.imagePath || ""),
    minPrice: safeNum(item.minPrice) ?? 0,
    maxPrice: safeNum(item.maxPrice) ?? 0,
    emi_StartFrom: safeNum(item.emiStart) ?? 0,
  }));
}

/* ─── Recommended models ───────────────────────────────────────── */

/**
 * Maps recommended vehicles (shown in the RecommendedVehicles carousel).
 */
export function mapRecommendedModels(dto: WebsiteModelDetail): V2RecommendedModel[] {
  return (dto.recommendedModels || []).map(
    (m: WebsiteRecommendedModel): V2RecommendedModel => {
      const emi = safeNum(m.emiStart);
      return {
        id: Number(m.id) || 0,
        name: m.name?.trim() || "Vehicle",
        slug: m.slug?.trim() || "",
        variantSlug: m.variantSlug?.trim() || "",
        image: mapThumbImage(m.imagePath, m.name),
        pricing: mapPricing(m.minPrice, m.maxPrice),
        emiStart: emi,
        formattedEmiStart: emi
          ? `EMI : ₹${Math.round(emi).toLocaleString("en-IN")}/Mo`
          : "EMI : N/A",
      };
    }
  );
}
