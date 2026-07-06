// ── Raw API Response Types ──────────────────────────────────────────────────

import type { WebsiteSimilarModel } from "@/api-client/new-vehicle/website-model/types";
import type { V2SimilarModel } from "./model.types";

export interface ModelPriceApiHeader {
  modelName: string;
  cityName: string;
  priceRange: string;
  emiStart: string;
  description: string;
  image: string;
}

export interface ModelPriceApiVariant {
  variantId: number;
  variantName: string;
  slug: string;
  fuelType: string;
  transmission: string;
  onRoadPrice: number;
  exShowroom: number;
  rto: number;
  insurance: number;
  tcs: number;
  fastTag: number;
  hypothecation: number;
  emi: string;
}

/** Note: API uses `varintId` (typo). We normalise to `variantId` in the mapper. */
export interface ModelPriceApiCityPrice {
  varintId: number;
  cityName: string;
  exShowroom: number;
  onRoad: number;
  emi: string;
}

export interface ModelPriceApiPopularCity {
  cityId: number;
  cityName: string;
  priceRange: string;
}

/**
 * Re-uses the shared `WebsiteSimilarModel` shape so the existing
 * `mapSimilarModels` mapper can be reused without rewriting.
 */
export type ModelPriceApiSimilarModel = WebsiteSimilarModel;

export interface ModelPriceApiFaq {
  question: string;
  answer: string;
}

/** A single vehicle entry inside a pricingTabs.tabs[].vehicles[] */
export interface ModelPriceApiPricingTabVehicle {
  id: number;
  slug: string;
  variantSlug: string;
  name: string;
  minPrice: number;
  maxPrice: number;
  imagePath: string | null;
  emiStart: number | null;
}

export interface ModelPriceApiPricingTab {
  label: string;
  maxPrice: number;
  vehicleCount: number;
  vehicles: ModelPriceApiPricingTabVehicle[];
}

export interface ModelPriceApiPricingTabs {
  tabs: ModelPriceApiPricingTab[];
}

/** compareSection item shape — consistent with other model pages */
export interface ModelPriceApiCompareItem {
  id: number;
  slug: string;
  variantSlug: string;
  name: string;
  minPrice: number;
  maxPrice: number;
  imagePath: string;
  emiStart: number;
}

export interface ModelPriceApiCompareSection {
  baseModel: ModelPriceApiCompareItem;
  compareModels: ModelPriceApiCompareItem[];
}

/** SEO metadata block in the price API response */
export interface ModelPriceApiSeo {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  metaRobots: number;
  canonicalUrl: string | null;
  ogTitle: string | null;
  ogDescription: string | null;
  ogImage: string | null;
  schemaJson: string | null;
}

export interface ModelPriceApiResponse {
  header: ModelPriceApiHeader;
  fuelTypes: string[];
  transmissions: string[];
  variantPrices: ModelPriceApiVariant[];
  cityPrices: ModelPriceApiCityPrice[];
  nearbyCities: ModelPriceApiPopularCity[] | null;
  popularCities: ModelPriceApiPopularCity[];
  similarModels: ModelPriceApiSimilarModel[];
  compareSection?: ModelPriceApiCompareSection;
  pricingTabs?: ModelPriceApiPricingTabs;
  faqs: ModelPriceApiFaq[];
  seo?: ModelPriceApiSeo;
}

// ── Mapped UI Types ─────────────────────────────────────────────────────────

export interface PriceHeader {
  modelName: string;
  cityName: string;
  priceRange: string;
  emiStart: string;
  description: string;
  /** Resolved (absolute) image URL — empty string if not provided. */
  image: string;
}

export interface PriceVariantBreakdown {
  variantId: number;
  variantName: string;
  slug: string;
  fuelType: string;
  transmission: string;
  onRoadPrice: number;
  exShowroom: number;
  rto: number;
  insurance: number;
  tcs: number;
  fastTag: number;
  hypothecation: number;
  /** tcs + fastTag + hypothecation — kept for the "Statutory Fees" UI row */
  statutory: number;
  emi: string;
}

export interface PriceCityPrice {
  variantId: number;
  cityName: string;
  exShowroom: number;
  onRoad: number;
  emi: string;
}

export interface PricePopularCity {
  cityId: number;
  cityName: string;
  priceRange: string;
}

/** Single variant row inside a `PriceCityGroup`. */
export interface PriceCityGroupVariant {
  variantId: number;
  /** Plain variant label, e.g. "Venue N Line N6 Turbo (Manual • Petrol)". */
  name: string;
  /** Positional model badge ("Base Model", "Mid Model", "Top Model" …). */
  model: string;
  onRoadPrice: string;
  exShowroomPrice: string;
  emi: string;
}

/**
 * `cityPrices` pivoted by city — drives the existing `PriceByCity` grid where
 * each card represents one city and exposes a per-variant dropdown.
 */
export interface PriceCityGroup {
  id: number;
  cityName: string;
  /** Local image asset (kept stable across cities — no API value to use). */
  image: string;
  variants: PriceCityGroupVariant[];
}

export interface PriceFaq {
  question: string;
  answer: string;
}

/** A vehicle card inside a pricing tab — fully resolved URLs */
export interface PricingTabVehicle {
  id: number;
  slug: string;
  name: string;
  /** Absolute S3 image URL — empty string if not provided */
  imagePath: string;
  minPrice: number;
  maxPrice: number;
  emiStart: number;
}

/** A single budget-range tab in the "Pricing Tabs" section */
export interface PricingTab {
  label: string;
  maxPrice: number;
  vehicleCount: number;
  vehicles: PricingTabVehicle[];
}

/**
 * Pre-built compare row for VehicleComparison.initialComparisons.
 * Mirrors ColourCompareRow / V2ImageCompareRow — same shape, kept local.
 */
export interface PriceCompareRow {
  modelId: number;
  modelName: string;
  modelMinPrice: number | undefined;
  modelMaxPrice: number | undefined;
  modelImage: string | undefined;
  variantId: string;
  variantSlug: string;
  categoryName: null;
  emi_StartFrom: number;

  compareModelId: number;
  compareModelName: string;
  compareModelMinPrice: number | undefined;
  compareModelMaxPrice: number | undefined;
  compareModelImage: string | undefined;
  compareVariantId: string;
  compareVariantSlug: string;
  compareCategoryName: null;
  compareModel_Emi_StartFrom: number;
}

/** Mapped SEO data for generateMetadata in price/page.tsx */
export interface PricePageSeo {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  canonicalUrl: string | null;
  ogTitle: string | null;
  ogDescription: string | null;
  ogImage: string | null;
}

export interface V2PriceRouteContext {
  slug: string;
  category: string;
}

export interface V2PricePageData {
  header: PriceHeader;
  modelName: string;
  description: string;
  fuelTypes: string[];
  transmissions: string[];
  variants: PriceVariantBreakdown[];
  cityPrices: PriceCityPrice[];
  cityPriceGroups: PriceCityGroup[];
  popularCities: PricePopularCity[];
  nearbyCities: PricePopularCity[];
  similarModels: V2SimilarModel[];
  /** Pre-built compare rows for VehicleComparison — empty when API returns no compareSection */
  compareRows: PriceCompareRow[];
  /** Pricing tabs with vehicle lists — first tab has SSR data; others are future-ready */
  pricingTabs: PricingTab[];
  faqs: PriceFaq[];
  seo: PricePageSeo | null;
  routeContext: V2PriceRouteContext;
}
