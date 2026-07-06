import { fetchVariantList } from "@/v2/api/newVehicle/variantList.api";
import type {
  V2VariantsPageData,
  VariantListApiItem,
  VariantsListItem,
} from "@/v2/domains/newVehicle/types/variants.types";

export type { V2VariantsPageData };

export interface GetVariantsPageInput {
  /** Model slug from route, e.g. "suv-maruti-suzuki-grand-vitara" */
  slug: string;
}

function mapVariants(variants: VariantListApiItem[]): VariantsListItem[] {
  return variants.map((v) => ({
    id: v.id,
    slug: v.slug?.trim() || "",
    variantName: v.variantName?.trim() || "",
    fuelType: v.fuelType?.trim() || "",
    transmission: v.transmission?.trim() || "",
    price: Number(v.priceValue) || 0,
    formattedPrice: v.price || "",
  }));
}

/**
 * Fetches and maps all data required to render the model variants page.
 *
 * @param input - Route context (slug)
 * @returns     `V2VariantsPageData` — or `null` if the API is unreachable
 */
export async function getVariantsPage(
  input: GetVariantsPageInput
): Promise<V2VariantsPageData | null> {
  const rawData = await fetchVariantList(input.slug);
  if (!rawData) return null;

  return {
    header: rawData.header,
    modelName: rawData.header.modelName,
    description: rawData.header.description,
    fuelTypes: Array.isArray(rawData.fuelTypes) ? rawData.fuelTypes : [],
    variants: mapVariants(rawData.variants || []),
    faqs: Array.isArray(rawData.faqs) ? rawData.faqs : [],
  };
}
