/**
 * @file mapModelColours.ts
 * @description Maps the raw model-color API DTO → V2 colours page UI data.
 *
 * Runs on: SERVER (called by getModelColoursPage.ts)
 */

import { MODEL_IMAGE_BASE_URL } from "@/screen/model-detailsV2/data/constants";
import type {
  ColourAlternativeItem,
  ColourCompareRow,
  ColourPageSeo,
  ColourSwatchItem,
  ColoursGalleryImage,
  ModelColoursApiAlternative,
  ModelColoursApiColorImage,
  ModelColoursApiCompareSection,
  ModelColoursApiGalleryImage,
  ModelColoursApiSeo,
} from "../types/colours.types";

/* ── Helpers ─────────────────────────────────────────────────────────── */

/** Resolves a relative image path to a fully-qualified S3 URL. */
function buildUrl(path: string | null | undefined): string {
  if (!path) return "";
  const trimmed = path.trim();
  if (!trimmed) return "";
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `${MODEL_IMAGE_BASE_URL}/${trimmed.replace(/^\//, "")}`;
}

/* ── Colour swatches ─────────────────────────────────────────────────── */

/**
 * Maps `images.colorImages[]` → `ColourSwatchItem[]` consumed by `<ModelColours />`.
 * Each swatch carries the colour name, hex/rgb code, and a fully-resolved image URL.
 */
export function mapSwatches(
  colorImages: ModelColoursApiColorImage[] | undefined,
  modelName: string
): ColourSwatchItem[] {
  if (!Array.isArray(colorImages)) return [];

  return colorImages
    .filter((c) => !!c?.imagePath)
    .map((c) => {
      const name = c.colorName?.trim() || "Color";
      return {
        name,
        hex: c.colorCode?.trim() || "#ffffff",
        image: buildUrl(c.imagePath),
        alt: c.altText?.trim() || `${modelName} ${name} colour`,
      };
    });
}

/* ── Alternatives ────────────────────────────────────────────────────── */

/**
 * Maps `alternatives[]` → `ColourAlternativeItem[]` consumed by `<ExploreColor />`.
 * Each card shows a vehicle name, price range, image, and colour swatch dots.
 */
export function mapAlternatives(
  alternatives: ModelColoursApiAlternative[] | undefined
): ColourAlternativeItem[] {
  if (!Array.isArray(alternatives)) return [];

  return alternatives.map((alt, idx) => ({
    id: alt.slug || `alt-${idx}`,
    name: alt.name?.trim() || "Vehicle",
    slug: alt.slug?.trim() || "",
    image: buildUrl(alt.image),
    priceRange: alt.priceRange?.trim() || "",
    colors: Array.isArray(alt.colorCodes)
      ? alt.colorCodes.map((c) => c?.trim()).filter(Boolean)
      : [],
  }));
}

/* ── Gallery images ──────────────────────────────────────────────────── */

/**
 * Maps exterior / interior gallery images.
 * `imagePath` is always a fully-resolved absolute URL so image components
 * (`GalleryCard`, `next/image`, `VehicleImage`) can use them directly.
 */
export function mapGalleryImages(
  images: ModelColoursApiGalleryImage[] | undefined,
  modelName: string = "Vehicle",
  type: "exterior" | "interior" = "exterior"
): ColoursGalleryImage[] {
  if (!Array.isArray(images)) return [];
  return images
    .filter((img) => !!img?.imagePath)
    .map((img) => ({
      imagePath: buildUrl(img.imagePath),
      altText: img.altText?.trim() || `${modelName} ${type}`,
    }));
}

/* ── Compare rows ────────────────────────────────────────────────────── */

/**
 * Maps `compareSection` from the API response → pre-built compare rows
 * that can be passed directly to `VehicleComparison.initialComparisons`.
 *
 * The baseModel is the `current` vehicle; each `compareModels` entry is a competitor.
 */
export function mapColourCompareRows(
  compareSection: ModelColoursApiCompareSection | undefined
): ColourCompareRow[] {
  const base = compareSection?.baseModel;
  const competitors = compareSection?.compareModels;

  if (!base || !Array.isArray(competitors) || competitors.length === 0) {
    return [];
  }

  return competitors.map((comp) => ({
    modelId: base.id,
    modelName: base.name?.trim() || "Vehicle",
    modelMinPrice: base.minPrice || undefined,
    modelMaxPrice: base.maxPrice || undefined,
    modelImage: buildUrl(base.imagePath),
    variantId: base.variantSlug,
    variantSlug: base.variantSlug,
    categoryName: null,
    emi_StartFrom: base.emiStart || 0,

    compareModelId: comp.id,
    compareModelName: comp.name?.trim() || "Vehicle",
    compareModelMinPrice: comp.minPrice || undefined,
    compareModelMaxPrice: comp.maxPrice || undefined,
    compareModelImage: buildUrl(comp.imagePath),
    compareVariantId: comp.variantSlug,
    compareVariantSlug: comp.variantSlug,
    compareCategoryName: null,
    compareModel_Emi_StartFrom: comp.emiStart || 0,
  }));
}

/* ── SEO ─────────────────────────────────────────────────────────────── */

/**
 * Maps the `seo` block from the API response → `ColourPageSeo` consumed by
 * `generateMetadata` in the Next.js page route.
 */
export function mapColourSeo(
  seo: ModelColoursApiSeo | undefined,
  modelName: string
): ColourPageSeo | null {
  if (!seo) return null;

  return {
    metaTitle: seo.metaTitle?.trim() || `${modelName} Colours`,
    metaDescription: seo.metaDescription?.trim() || "",
    metaKeywords: seo.metaKeywords?.trim() || "",
    canonicalUrl: seo.canonicalUrl?.trim() || null,
    ogTitle: seo.ogTitle?.trim() || null,
    ogDescription: seo.ogDescription?.trim() || null,
    ogImage: seo.ogImage ? buildUrl(seo.ogImage) : null,
  };
}
