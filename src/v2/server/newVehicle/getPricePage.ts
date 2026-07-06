/**
 * @file getPricePage.ts
 * @description SERVER SIDE DATA ORCHESTRATOR for the Model Price page (V2).
 *
 * Runs on: SERVER only — never import this in client components.
 *
 * Flow:
 *   page.tsx params
 *     → getPricePage()
 *       → fetchModelPrice()  [newVehicle microservice]
 *       → mapPricePageData() [inline sub-mappers]
 *     → V2PricePageData (props for ModelPricePageV2)
 */

import { fetchModelPrice } from "@/v2/api/newVehicle/modelPrice.api";
import { MODEL_IMAGE_BASE_URL } from "@/screen/model-detailsV2/data/constants";
import { mapSimilarModels } from "@/v2/domains/newVehicle/mappers/mapRecommended";
import type { WebsiteModelDetail } from "@/api-client/new-vehicle/website-model/types";
import type { V2SimilarModel } from "@/v2/domains/newVehicle/types/model.types";
import type {
  ModelPriceApiCityPrice,
  ModelPriceApiCompareSection,
  ModelPriceApiFaq,
  ModelPriceApiHeader,
  ModelPriceApiPopularCity,
  ModelPriceApiPricingTabs,
  ModelPriceApiResponse,
  ModelPriceApiSeo,
  ModelPriceApiVariant,
  PriceCityGroup,
  PriceCityGroupVariant,
  PriceCityPrice,
  PriceCompareRow,
  PriceFaq,
  PriceHeader,
  PricePageSeo,
  PricePopularCity,
  PricingTab,
  PriceVariantBreakdown,
  V2PricePageData,
} from "@/v2/domains/newVehicle/types/price.types";

export type { V2PricePageData };

export interface GetPricePageInput {
  /** Model slug from route, e.g. "compact-suv-cars-maruti-suzuki-brezza" */
  slug: string;
  /** Category slug from route (e.g. "cars") — used by SimilarVehicles links. */
  category: string;
}

// ── Helpers ─────────────────────────────────────────────────────────────────

const toStr = (val: unknown): string =>
  typeof val === "string" ? val.trim() : "";

const toNum = (val: unknown): number => {
  const n = Number(val);
  return Number.isFinite(n) ? n : 0;
};

const resolveImage = (path?: string | null): string => {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  return `${MODEL_IMAGE_BASE_URL}/${path.replace(/^\/+/, "")}`;
};

// ── Sub-mappers ─────────────────────────────────────────────────────────────

function mapHeader(header?: ModelPriceApiHeader | null): PriceHeader {
  return {
    modelName: toStr(header?.modelName),
    cityName: toStr(header?.cityName),
    priceRange: toStr(header?.priceRange),
    emiStart: toStr(header?.emiStart),
    description: toStr(header?.description),
    image: resolveImage(header?.image),
  };
}

function mapVariants(
  variants?: ModelPriceApiVariant[] | null,
): PriceVariantBreakdown[] {
  if (!Array.isArray(variants)) return [];
  return variants.map((v) => {
    const tcs = toNum(v?.tcs);
    const fastTag = toNum(v?.fastTag);
    const hypothecation = toNum(v?.hypothecation);
    return {
      variantId: toNum(v?.variantId),
      variantName: toStr(v?.variantName),
      slug: toStr(v?.slug),
      fuelType: toStr(v?.fuelType),
      transmission: toStr(v?.transmission),
      onRoadPrice: toNum(v?.onRoadPrice),
      exShowroom: toNum(v?.exShowroom),
      rto: toNum(v?.rto),
      insurance: toNum(v?.insurance),
      tcs,
      fastTag,
      hypothecation,
      statutory: tcs + fastTag + hypothecation,
      emi: toStr(v?.emi),
    };
  });
}

function mapCityPrices(
  rows?: ModelPriceApiCityPrice[] | null,
): PriceCityPrice[] {
  if (!Array.isArray(rows)) return [];
  return rows.map((c) => ({
    variantId: toNum(c?.varintId),
    cityName: toStr(c?.cityName),
    exShowroom: toNum(c?.exShowroom),
    onRoad: toNum(c?.onRoad),
    emi: toStr(c?.emi),
  }));
}

function mapPopularCities(
  rows?: ModelPriceApiPopularCity[] | null,
): PricePopularCity[] {
  if (!Array.isArray(rows)) return [];
  return rows.map((c) => ({
    cityId: toNum(c?.cityId),
    cityName: toStr(c?.cityName),
    priceRange: toStr(c?.priceRange),
  }));
}

/**
 * Reuses the main page's `mapSimilarModels` (same `WebsiteSimilarModel`
 * shape) so the price page produces the exact `V2SimilarModel[]` that
 * `SimilarVehicles` already knows how to render — no UI changes needed.
 */
function mapPriceSimilarModels(
  rows?: ModelPriceApiResponse["similarModels"] | null,
): V2SimilarModel[] {
  if (!Array.isArray(rows) || rows.length === 0) return [];
  return mapSimilarModels({ similarModels: rows } as WebsiteModelDetail);
}

const formatINR = (value: number): string =>
  `₹${value.toLocaleString("en-IN")}`;

const MODEL_BADGES = [
  "Base Model",
  "Mid Model",
  "Mid+ Model",
  "Top Model",
  "Top+ Model",
] as const;

const positionalBadge = (index: number, total: number): string => {
  if (total <= 1) return "Base Model";
  if (index === 0) return MODEL_BADGES[0];
  if (index === total - 1) return MODEL_BADGES[3];
  const middleSlots = MODEL_BADGES.slice(1, -1);
  return middleSlots[Math.min(index - 1, middleSlots.length - 1)] ?? "Variant";
};

const variantDescriptor = (
  v: ModelPriceApiVariant | undefined,
  modelName: string,
): string => {
  if (!v) return modelName || "Variant";
  const base = v.variantName?.trim() || modelName || "Variant";
  const tags = [v.fuelType, v.transmission].filter(Boolean).join(" • ");
  return tags ? `${base} (${tags})` : base;
};

/**
 * Pivots the flat `(variant × city)` `cityPrices` rows into a per-city
 * structure consumable by the existing `PriceByCity` grid. Variant names
 * + transmission/fuel are enriched from `variantPrices`.
 */
function mapCityPriceGroups(
  rows: ModelPriceApiCityPrice[],
  variants: ModelPriceApiVariant[],
  modelName: string,
): PriceCityGroup[] {
  if (!Array.isArray(rows) || rows.length === 0) return [];

  const variantById = new Map<number, ModelPriceApiVariant>();
  variants.forEach((v) => {
    if (v?.variantId) variantById.set(v.variantId, v);
  });

  const variantOrder = variants.map((v) => v.variantId);
  const totalVariants = variantOrder.length;

  const grouped = new Map<string, ModelPriceApiCityPrice[]>();
  rows.forEach((row) => {
    const city = toStr(row?.cityName);
    if (!city) return;
    const list = grouped.get(city) ?? [];
    list.push(row);
    grouped.set(city, list);
  });

  let id = 0;
  return Array.from(grouped.entries()).map(([cityName, cityRows]) => {
    const sorted = [...cityRows].sort((a, b) => {
      const ai = variantOrder.indexOf(a.varintId);
      const bi = variantOrder.indexOf(b.varintId);
      return (ai === -1 ? Number.MAX_SAFE_INTEGER : ai) -
        (bi === -1 ? Number.MAX_SAFE_INTEGER : bi);
    });

    const mappedVariants: PriceCityGroupVariant[] = sorted.map(
      (row, idx): PriceCityGroupVariant => {
        const variantMeta = variantById.get(row.varintId);
        const positional = totalVariants > 0
          ? positionalBadge(
              variantOrder.indexOf(row.varintId) === -1
                ? idx
                : variantOrder.indexOf(row.varintId),
              totalVariants,
            )
          : "Variant";
        return {
          variantId: toNum(row.varintId),
          name: variantDescriptor(variantMeta, modelName),
          model: positional,
          onRoadPrice: formatINR(toNum(row.onRoad)),
          exShowroomPrice: formatINR(toNum(row.exShowroom)),
          emi: toStr(row.emi),
        };
      },
    );

    return {
      id: ++id,
      cityName,
      image: "/assets/images/delhi_location_img.png",
      variants: mappedVariants,
    };
  });
}

function mapCompareRows(
  section?: ModelPriceApiCompareSection | null,
): PriceCompareRow[] {
  const base = section?.baseModel;
  const competitors = section?.compareModels;
  if (!base || !Array.isArray(competitors) || competitors.length === 0) return [];

  return competitors.map((comp) => ({
    modelId: base.id,
    modelName: toStr(base.name),
    modelMinPrice: toNum(base.minPrice) || undefined,
    modelMaxPrice: toNum(base.maxPrice) || undefined,
    modelImage: resolveImage(base.imagePath),
    variantId: toStr(base.variantSlug),
    variantSlug: toStr(base.variantSlug),
    categoryName: null,
    emi_StartFrom: toNum(base.emiStart),

    compareModelId: comp.id,
    compareModelName: toStr(comp.name),
    compareModelMinPrice: toNum(comp.minPrice) || undefined,
    compareModelMaxPrice: toNum(comp.maxPrice) || undefined,
    compareModelImage: resolveImage(comp.imagePath),
    compareVariantId: toStr(comp.variantSlug),
    compareVariantSlug: toStr(comp.variantSlug),
    compareCategoryName: null,
    compareModel_Emi_StartFrom: toNum(comp.emiStart),
  }));
}

function mapPricingTabs(
  raw?: ModelPriceApiPricingTabs | null,
): PricingTab[] {
  if (!raw?.tabs || !Array.isArray(raw.tabs)) return [];

  return raw.tabs.map((tab) => ({
    label: toStr(tab.label),
    maxPrice: toNum(tab.maxPrice),
    vehicleCount: toNum(tab.vehicleCount),
    vehicles: (Array.isArray(tab.vehicles) ? tab.vehicles : []).map((v) => ({
      id: toNum(v.id),
      slug: toStr(v.slug),
      name: toStr(v.name),
      imagePath: resolveImage(v.imagePath),
      minPrice: toNum(v.minPrice),
      maxPrice: toNum(v.maxPrice),
      emiStart: toNum(v.emiStart),
    })),
  }));
}

function mapPriceSeo(
  raw?: ModelPriceApiSeo | null,
  modelName?: string,
): PricePageSeo | null {
  if (!raw) return null;
  return {
    metaTitle: toStr(raw.metaTitle) || `${modelName || "Vehicle"} Price`,
    metaDescription: toStr(raw.metaDescription),
    metaKeywords: toStr(raw.metaKeywords),
    canonicalUrl: raw.canonicalUrl?.trim() || null,
    ogTitle: raw.ogTitle?.trim() || null,
    ogDescription: raw.ogDescription?.trim() || null,
    ogImage: raw.ogImage ? resolveImage(raw.ogImage) : null,
  };
}

function mapFaqs(rows?: ModelPriceApiFaq[] | null): PriceFaq[] {
  if (!Array.isArray(rows)) return [];
  return rows
    .filter((f): f is ModelPriceApiFaq => Boolean(f?.question))
    .map((f) => ({
      question: f.question,
      answer: typeof f.answer === "string" ? f.answer : "",
    }));
}

function mapPricePageData(
  raw: ModelPriceApiResponse,
  routeContext: V2PricePageData["routeContext"],
): V2PricePageData {
  const header = mapHeader(raw.header);
  const variantsRaw = Array.isArray(raw.variantPrices) ? raw.variantPrices : [];
  return {
    header,
    modelName: header.modelName,
    description: header.description,
    fuelTypes: Array.isArray(raw.fuelTypes) ? raw.fuelTypes.filter(Boolean) : [],
    transmissions: Array.isArray(raw.transmissions)
      ? raw.transmissions.filter(Boolean)
      : [],
    variants: mapVariants(variantsRaw),
    cityPrices: mapCityPrices(raw.cityPrices),
    cityPriceGroups: mapCityPriceGroups(
      Array.isArray(raw.cityPrices) ? raw.cityPrices : [],
      variantsRaw,
      header.modelName,
    ),
    popularCities: mapPopularCities(raw.popularCities),
    nearbyCities: mapPopularCities(raw.nearbyCities),
    similarModels: mapPriceSimilarModels(raw.similarModels),
    compareRows: mapCompareRows(raw.compareSection),
    pricingTabs: mapPricingTabs(raw.pricingTabs),
    faqs: mapFaqs(raw.faqs),
    seo: mapPriceSeo(raw.seo, header.modelName),
    routeContext,
  };
}

// ── Public API ──────────────────────────────────────────────────────────────

/**
 * Fetches and maps all data required to render the model price page.
 *
 * @param input - Route context (slug, category)
 * @returns     `V2PricePageData` — or `null` if the API is unreachable
 */
export async function getPricePage(
  input: GetPricePageInput,
): Promise<V2PricePageData | null> {
  const raw = await fetchModelPrice(input.slug);
  if (!raw) return null;
  return mapPricePageData(raw, {
    slug: input.slug,
    category: input.category,
  });
}
