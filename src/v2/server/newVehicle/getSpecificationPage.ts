import { fetchModelSpecs } from "@/v2/api/newVehicle/modelSpecs.api";
import { MODEL_IMAGE_BASE_URL } from "@/screen/model-detailsV2/data/constants";
import type {
  ModelSpecsApiCompareSection,
  ModelSpecsApiFeatureTab,
  ModelSpecsApiResponse,
  ModelSpecsApiSeo,
  SpecsCompareRow,
  SpecsFeatureItem,
  SpecsFeatureTab,
  SpecsKeyFeatureItem,
  SpecsPageSeo,
  SpecsTabItem,
  V2SpecificationPageData,
} from "@/v2/domains/newVehicle/types/specs.types";

export type { V2SpecificationPageData };

export interface GetSpecificationPageInput {
  /** Model slug from route, e.g. "suv-cars-hyundai-creta" */
  slug: string;
}

// ── Helpers ─────────────────────────────────────────────────────────────────

const resolveImage = (path?: string | null): string => {
  if (!path) return "";
  if (/^https?:\/\//i.test(path)) return path;
  return `${MODEL_IMAGE_BASE_URL}/${path.replace(/^\/+/, "")}`;
};

// ── Sub-mappers ──────────────────────────────────────────────────────────────

function mapFeatures(
  features: ModelSpecsApiResponse["features"]
): SpecsFeatureItem[] {
  return (features || []).map((f) => ({
    id: f.key,
    title: f.key.trim(),
    value: f.value,
    image: f.imagePath
      ? {
          src: resolveImage(f.imagePath),
          rawPath: f.imagePath,
          alt: f.key.trim(),
        }
      : null,
  }));
}

function mapKeyFeatures(
  keyFeatures: ModelSpecsApiResponse["keyFeatures"]
): SpecsKeyFeatureItem[] {
  return (keyFeatures || []).map((f) => ({
    label: f.label,
    available: f.value?.trim().toLowerCase() === "yes",
  }));
}

function mapSpecifications(
  groups: ModelSpecsApiResponse["specifications"]
): Record<string, SpecsTabItem[]> {
  return (groups || []).reduce<Record<string, SpecsTabItem[]>>((acc, group) => {
    acc[group.groupName] = group.items.map((item) => ({
      attributeName: group.groupName,
      subAttributeName: item.label,
      value: item.value,
    }));
    return acc;
  }, {});
}

/**
 * Maps featureTabs from the API response.
 *
 * SSR loads only the first main tab's first sub-tab vehicles.
 * All other sub-tabs have empty vehicles[] per the API response,
 * so remaining tabs are future-ready for client-side loading.
 *
 * Pre-formats `id` and `label` for direct use with UnderLineTabs / BrandFeatureTabs.
 */
function mapFeatureTabs(
  rawTabs?: ModelSpecsApiFeatureTab[]
): SpecsFeatureTab[] {
  if (!Array.isArray(rawTabs)) return [];

  return rawTabs.map((tab, tabIdx) => ({
    id: String(tabIdx),
    label: tab.name,
    name: tab.name,
    subTabs: (tab.subTabs || []).map((sub, subIdx) => ({
      id: String(subIdx),
      label: `${sub.name} (${sub.count})`,
      name: sub.name,
      count: sub.count,
      vehicles: (sub.vehicles || []).map((v) => ({
        id: v.id,
        slug: v.slug,
        name: v.name,
        imagePath: resolveImage(v.imagePath),
        minPrice: v.minPrice || 0,
        maxPrice: v.maxPrice || 0,
        emiStart: v.emiStart || 0,
      })),
    })),
  }));
}

function mapSpecsCompareRows(
  section?: ModelSpecsApiCompareSection | null
): SpecsCompareRow[] {
  const base = section?.baseModel;
  const competitors = section?.compareModels;
  if (!base || !Array.isArray(competitors) || competitors.length === 0) return [];

  return competitors.map((comp) => ({
    modelId: base.id,
    modelName: base.name?.trim() || "Vehicle",
    modelMinPrice: base.minPrice || undefined,
    modelMaxPrice: base.maxPrice || undefined,
    modelImage: resolveImage(base.imagePath),
    variantId: base.variantSlug,
    variantSlug: base.variantSlug,
    categoryName: null,
    emi_StartFrom: base.emiStart || 0,

    compareModelId: comp.id,
    compareModelName: comp.name?.trim() || "Vehicle",
    compareModelMinPrice: comp.minPrice || undefined,
    compareModelMaxPrice: comp.maxPrice || undefined,
    compareModelImage: resolveImage(comp.imagePath),
    compareVariantId: comp.variantSlug,
    compareVariantSlug: comp.variantSlug,
    compareCategoryName: null,
    compareModel_Emi_StartFrom: comp.emiStart || 0,
  }));
}

function mapSpecsSeo(
  raw?: ModelSpecsApiSeo | null,
  modelName?: string
): SpecsPageSeo | null {
  if (!raw) return null;
  return {
    metaTitle: raw.metaTitle?.trim() || `${modelName || "Vehicle"} Specifications`,
    metaDescription: raw.metaDescription?.trim() || "",
    metaKeywords: raw.metaKeywords?.trim() || "",
    canonicalUrl: raw.canonicalUrl?.trim() || null,
    ogTitle: raw.ogTitle?.trim() || null,
    ogDescription: raw.ogDescription?.trim() || null,
    ogImage: raw.ogImage ? resolveImage(raw.ogImage) : null,
  };
}

// ── Public API ───────────────────────────────────────────────────────────────

/**
 * Fetches and maps all data required to render the model specification page.
 *
 * @param input - Route context (slug)
 * @returns     `V2SpecificationPageData` — or `null` if the API is unreachable
 */
export async function getSpecificationPage(
  input: GetSpecificationPageInput
): Promise<V2SpecificationPageData | null> {
  const rawData = await fetchModelSpecs(input.slug);
  if (!rawData) return null;

  return {
    header: rawData.header,
    modelName: rawData.header.modelName,
    description: rawData.header.description,
    variantName: rawData.variantName,
    features: mapFeatures(rawData.features),
    exteriorImages: (rawData.exteriorImages || []).map((img) => ({
      imagePath: resolveImage(img.imagePath),
      altText: img.altText,
    })),
    interiorImages: (rawData.interiorImages || []).map((img) => ({
      imagePath: resolveImage(img.imagePath),
      altText: img.altText,
    })),
    keySpecs: rawData.keySpecs || [],
    keyFeatures: mapKeyFeatures(rawData.keyFeatures),
    specifications: mapSpecifications(rawData.specifications),
    featureTabs: mapFeatureTabs(rawData.featureTabs),
    compareRows: mapSpecsCompareRows(rawData.compareSection),
    faqs: rawData.faqs || [],
    seo: mapSpecsSeo(rawData.seo, rawData.header.modelName),
  };
}
