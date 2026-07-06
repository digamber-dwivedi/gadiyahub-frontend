/**
 * @file colours.types.ts
 * @description Types for the model colours page (/[category]/[model]/colours).
 *
 * 1. Raw API DTOs  — response shape from the backend.
 * 2. Mapped UI types — clean, prop-friendly objects consumed by components.
 */

import type { ModelSpecsApiHeader } from "./specs.types";

/* ──────────────────────────────────────────────────────────────────────
   Raw API response — GET /api/panel/website/model-color?Slug={slug}
   ────────────────────────────────────────────────────────────────────── */

export interface ModelColoursApiAlternative {
  name: string;
  slug: string;
  image: string;
  priceRange: string;
  colorCodes: string[];
}

export interface ModelColoursApiGalleryImage {
  imagePath: string;
  altText: string | null;
}

export interface ModelColoursApiColorImage {
  imagePath: string;
  altText: string | null;
  colorCode: string;
  colorName: string;
}

export interface ModelColoursApiImages {
  exteriorImagesCount: number;
  interiorImagesCount: number;
  exteriorImages: ModelColoursApiGalleryImage[];
  interiorImages: ModelColoursApiGalleryImage[];
  colorImages: ModelColoursApiColorImage[];
}

export interface ModelColoursApiFaq {
  question: string;
  answer: string;
}

/** compareSection item shape — same structure used across all model pages */
export interface ModelColoursApiCompareItem {
  id: number;
  slug: string;
  variantSlug: string;
  name: string;
  minPrice: number;
  maxPrice: number;
  imagePath: string;
  emiStart: number;
}

/** compareSection block in the colour API response */
export interface ModelColoursApiCompareSection {
  baseModel: ModelColoursApiCompareItem;
  compareModels: ModelColoursApiCompareItem[];
}

/** SEO metadata block in the colour API response */
export interface ModelColoursApiSeo {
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

export interface ModelColoursApiResponse {
  header: ModelSpecsApiHeader;
  compareSection?: ModelColoursApiCompareSection;
  alternatives: ModelColoursApiAlternative[];
  images: ModelColoursApiImages;
  faqs?: ModelColoursApiFaq[];
  seo?: ModelColoursApiSeo;
}

/* ──────────────────────────────────────────────────────────────────────
   Mapped UI types (consumed by ModelColoursPageV2 and child components)
   ────────────────────────────────────────────────────────────────────── */

/** A single colour swatch + its hero image (consumed by ModelColours). */
export interface ColourSwatchItem {
  name: string;
  hex: string;
  image: string;
  alt: string;
}

/** A single alternative-vehicle card (consumed by ExploreColor). */
export interface ColourAlternativeItem {
  id: string;
  name: string;
  slug: string;
  image: string;
  priceRange: string;
  colors: string[];
}

/**
 * Image pair for exterior / interior gallery sections.
 * `imagePath` is always a fully-resolved absolute URL.
 */
export interface ColoursGalleryImage {
  imagePath: string;
  altText: string | null;
}

/**
 * Pre-built compare row consumed by VehicleComparison.initialComparisons.
 * Shape mirrors ModelCompareSection's adapter output so the same component works.
 */
export interface ColourCompareRow {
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

/** Mapped SEO data passed to generateMetadata in page.tsx */
export interface ColourPageSeo {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  canonicalUrl: string | null;
  ogTitle: string | null;
  ogDescription: string | null;
  ogImage: string | null;
}

/** Final SSR payload consumed by ModelColoursPageV2 */
export interface V2ColoursPageData {
  header: ModelSpecsApiHeader;
  modelName: string;
  description: string;
  swatches: ColourSwatchItem[];
  alternatives: ColourAlternativeItem[];
  /** Exterior images with fully-resolved absolute URLs */
  exteriorImages: ColoursGalleryImage[];
  /** Interior images with fully-resolved absolute URLs */
  interiorImages: ColoursGalleryImage[];
  faqs: ModelColoursApiFaq[];
  /** Pre-built compare rows for VehicleComparison */
  compareRows: ColourCompareRow[];
  /** Mapped SEO data for generateMetadata */
  seo: ColourPageSeo | null;
}
