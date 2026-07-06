import type { ModelSpecsApiHeader } from "./specs.types";

// ── Raw API Response Types ──────────────────────────────────────────────────

export interface VariantListApiItem {
  id: number;
  variantName: string;
  slug: string;
  fuelType: string;
  transmission: string;
  priceValue: number;
  price: string;
}

export interface VariantListApiFaq {
  question: string;
  answer: string;
}

export interface VariantListApiResponse {
  header: ModelSpecsApiHeader;
  fuelTypes: string[];
  variants: VariantListApiItem[];
  faqs: VariantListApiFaq[];
}

// ── Mapped UI Types ─────────────────────────────────────────────────────────

/** Shape consumed by VariantCard — price is numeric for UI formatting */
export interface VariantsListItem {
  id: number;
  slug: string;
  variantName: string;
  fuelType: string;
  transmission: string;
  price: number;
  formattedPrice: string;
}

export interface V2VariantsPageData {
  header: ModelSpecsApiHeader;
  modelName: string;
  description: string;
  fuelTypes: string[];
  variants: VariantsListItem[];
  faqs: VariantListApiFaq[];
}
