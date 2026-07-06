/**
 * @file mapVariants.ts
 * @description Maps API DTO → V2 variant data.
 *
 * Runs on: SERVER
 * Input:   WebsiteModelVariants (from WebsiteModelDetail.variants)
 * Output:  V2Variants — used by the VariantList component
 */

import type { WebsiteModelDetail } from "@/api-client/new-vehicle/website-model/types";
import type { V2VariantItem, V2Variants } from "../types/model.types";

const formatPrice = (value: number | null): string => {
  if (!value) return "Ask Price";
  if (value >= 100_000) return `₹${(value / 100_000).toFixed(2)} L`;
  return `₹${value.toLocaleString("en-IN")}`;
};

const safeNum = (v: unknown): number | null => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : null;
};

/**
 * Maps a single variant entry to V2VariantItem.
 * Used by: each row in the VariantList component.
 */
function mapVariantItem(raw: WebsiteModelDetail["variants"]["variants"][number]): V2VariantItem {
  const price = safeNum(raw.price);
  return {
    id: Number(raw.id) || 0,
    slug: raw.slug?.trim() || "",
    name: raw.variantName?.trim() || "Variant",
    fuelType: raw.fuelType?.trim() || "",
    transmission: raw.transmission?.trim() || "",
    price,
    formattedPrice: formatPrice(price),
    hasPrice: price !== null,
  };
}

/**
 * Maps all variant data (items + filter options) from the API DTO.
 * Includes `total` and `hasVariants` to match ModelVariants shape.
 * Used by: VariantList component (vehicleName, variants, filter UI).
 *
 * @param dto - Full WebsiteModelDetail
 */
export function mapVariants(dto: WebsiteModelDetail): V2Variants {
  const raw = dto.variants;
  const items = (raw?.variants || []).map(mapVariantItem);
  return {
    fuelOptions: Array.isArray(raw?.fuelOptions) ? raw.fuelOptions : [],
    transmissions: Array.isArray(raw?.transmissions) ? raw.transmissions : [],
    items,
    total: Number(dto.totalVariants) || items.length,
    hasVariants: items.length > 0,
  };
}
