/**
 * @file variantDetail.types.ts
 * @description V2 types for the Variant Detail page — both raw API DTOs
 * and the mapped UI-friendly types consumed by VariantDetailPageV2.
 *
 * Source of truth: /api/panel/website/variant-list?Slug={variantSlug}&StateId={stateId}
 */

// ── Raw API Response Types ──────────────────────────────────────────────────

export interface VariantDetailPriceBreakdown {
  exShowroom: number;
  rto: number;
  insurance: number;
  tcs: number;
  fastTag: number;
  total: number;
  exShowroomFormatted: string;
  rtoFormatted: string;
  insuranceFormatted: string;
  tcsFormatted: string;
  fastTagFormatted: string;
  totalFormatted: string;
}

export interface VariantDetailKeySpecItem {
  key: string;
  value: string;
}

export interface VariantDetailKeySpecGroup {
  attributeName: string;
  itemCount: number;
  items: VariantDetailKeySpecItem[];
}

export interface VariantDetailSpecItem {
  label: string;
  value: string;
}

export interface VariantDetailSpecGroup {
  groupName: string;
  items: VariantDetailSpecItem[];
}

export interface VariantDetailImageItem {
  imagePath: string;
  altText: string;
}

export interface VariantDetailCompareVariant {
  id: number;
  variantName: string;
  slug: string;
  fuelType: string;
  transmission: string;
  priceValue: number;
  price: string;
  isSelected: boolean;
}

export interface VariantDetailPopularVehicle {
  id: number;
  name: string;
  slug: string;
  image: string;
  priceRange: string;
}

export interface VariantDetailFaq {
  question: string;
  answer: string;
}

export interface VariantDetailSeoDetails {
  metaTitle?: string;
  metaDescription?: string;
  canonicalUrl?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
}

/** Raw API response DTO — matches /api/panel/website/variant-list response */
export interface VariantDetailApiData {
  modelName: string;
  modelSlug: string;
  variantName: string;
  variantSlug: string;
  fuelType: string;
  transmission: string;
  price: string;
  priceValue: number;
  emi: string;
  thumbnail: string;
  priceBreakdown: VariantDetailPriceBreakdown;
  keySpecifications: VariantDetailKeySpecGroup[];
  specifications: VariantDetailSpecGroup[];
  exteriorImages: VariantDetailImageItem[];
  interiorImages: VariantDetailImageItem[];
  compareVariants: VariantDetailCompareVariant[];
  availableFuelTypes: string[];
  popularVehicles: VariantDetailPopularVehicle[];
  upcomingVehicles: unknown[];
  faqs: VariantDetailFaq[];
  seoDetails: VariantDetailSeoDetails | null;
}

// ── V2 Mapped Types (consumed by VariantDetailPageV2) ──────────────────────

export interface V2VariantDetailRouteContext {
  variantSlug: string;
  modelSlug: string;
  category: string;
  stateId: number;
}

export interface V2VariantFaq {
  question: string;
  answerHtml: string;
}

export interface V2VariantPriceBreakdown {
  exShowroom: number;
  rto: number;
  insurance: number;
  tcs: number;
  fastTag: number;
  total: number;
  exShowroomFormatted: string;
  rtoFormatted: string;
  insuranceFormatted: string;
  tcsFormatted: string;
  fastTagFormatted: string;
  totalFormatted: string;
}

export interface V2VariantKeySpecItem {
  key: string;
  value: string;
}

export interface V2VariantKeySpecGroup {
  attributeName: string;
  itemCount: number;
  items: V2VariantKeySpecItem[];
}

export interface V2VariantCompareItem {
  id: number;
  variantName: string;
  slug: string;
  fuelType: string;
  transmission: string;
  priceValue: number;
  price: string;
  isSelected: boolean;
}

export interface V2VariantPopularVehicle {
  id: number;
  name: string;
  slug: string;
  image: string;
  priceRange: string;
}

/** Clean variant detail model — mapped from raw API DTO */
export interface V2VariantDetail {
  modelName: string;
  modelSlug: string;
  variantName: string;
  variantSlug: string;
  fuelType: string;
  transmission: string;
  price: string;
  priceValue: number;
  emi: string;
  thumbnail: string;
  priceBreakdown: V2VariantPriceBreakdown;
  keySpecifications: V2VariantKeySpecGroup[];
  compareVariants: V2VariantCompareItem[];
  availableFuelTypes: string[];
  popularVehicles: V2VariantPopularVehicle[];
  faqs: V2VariantFaq[];
}

/** Pre-mapped component data computed SERVER-SIDE in getVariantDetailPage.ts */
export interface V2VariantDetailPreMapped {
  /** For VehicleImageGallery — exterior + interior images with full URLs */
  galleryData: {
    exteriorImages: Array<{ imagePath: string; altText: string | null }>;
    interiorImages: Array<{ imagePath: string; altText: string | null }>;
    colorImages: never[];
  };
  /** For SpecificationTabs — grouped specs keyed by category name */
  specificationTabsData: Record<
    string,
    Array<{ subAttributeName: string; value: string }>
  >;
}

/** Full SSR payload for the variant detail page */
export interface V2VariantDetailPageData {
  variantDetail: V2VariantDetail;
  routeContext: V2VariantDetailRouteContext;
  preMapped: V2VariantDetailPreMapped;
}
