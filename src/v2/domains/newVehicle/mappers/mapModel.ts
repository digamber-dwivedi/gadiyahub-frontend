/**
 * @file mapModel.ts
 * @description Maps API DTO → V2 UI model (basic info, content, pricing, specs, faqs, meta).
 *
 * Runs on: SERVER (called inside getModelPage.ts)
 * Input:   WebsiteModelDetail (raw API DTO from newVehicle microservice)
 * Output:  Partial V2ModelDetail fields (basicInfo, content, pricing, specifications, faqs, meta)
 */

import type { WebsiteModelDetail } from "@/api-client/new-vehicle/website-model/types";
import type {
  V2BasicInfo,
  V2Content,
  V2Faq,
  V2Meta,
  V2Pricing,
  V2SpecificationItem,
  V2SpecificationSection,
} from "../types/model.types";

/* ─── Helpers ──────────────────────────────────────────────────── */

/** Safely coerce unknown → trimmed string */
const str = (v: unknown, fallback = ""): string =>
  typeof v === "string" && v.trim() ? v.trim() : fallback;

/** Safely coerce unknown → positive number or null */
const num = (v: unknown): number | null => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : null;
};

/** Format a numeric price value to Indian currency string */
const formatPrice = (value: number | null): string => {
  if (!value) return "Ask Price";
  if (value >= 10_000_000) return `₹${(value / 10_000_000).toFixed(2)} Cr`;
  if (value >= 100_000) return `₹${(value / 100_000).toFixed(2)} L`;
  return `₹${value.toLocaleString("en-IN")}`;
};

/** Produce a stable slug-based ID for list items */
const makeId = (label: string, index: number): string => {
  const slug = label
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return slug || `item-${index}`;
};

/** Strip HTML tags to get plain text */
const stripHtml = (html: string): string =>
  html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();

/** Parse "Yes"/"No" availability values */
const parseAvailability = (value: string): boolean | null => {
  const v = value.trim().toLowerCase();
  if (v === "yes") return true;
  if (v === "no") return false;
  return null;
};

/* ─── Sub-mappers ──────────────────────────────────────────────── */

/**
 * Maps model identity and category fields.
 * Used by: page title, breadcrumbs, sidebar, most components.
 */
export function mapBasicInfo(
  dto: WebsiteModelDetail,
  categorySlug: string
): V2BasicInfo {
  return {
    id: Number(dto.id) || 0,
    name: str(dto.name, "Vehicle"),
    slug: str(dto.slug),
    brandId: Number(dto.brandId) || 0,
    brandName: null, // not returned by this endpoint; resolved via category
    categoryId: Number(dto.categoryId) || 0,
    categoryName: null,
    categorySlug,
    subCategoryId: Number(dto.subCategoryId) || 0,
    bodyType: str(dto.bodyType),
  };
}

/**
 * Maps HTML description + plain-text version.
 * Used by: description section, meta tags.
 */
export function mapContent(dto: WebsiteModelDetail): V2Content {
  const html = str(dto.description);
  return {
    descriptionHtml: html,
    descriptionText: stripHtml(html),
  };
}

/**
 * Maps price range with formatted display strings.
 * Used by: ModelDetailsCard, StickySidebar, VariantList.
 */
export function mapPricing(
  minPrice: unknown,
  maxPrice: unknown
): V2Pricing {
  const min = num(minPrice);
  const max = num(maxPrice);
  const fMin = formatPrice(min);
  const fMax = formatPrice(max);

  let formattedRange = "Ask Price";
  if (min && max) formattedRange = `${fMin} – ${fMax}`;
  else if (min) formattedRange = fMin;
  else if (max) formattedRange = fMax;

  return { min, max, formattedMin: fMin, formattedMax: fMax, formattedRange, hasPrice: !!(min || max) };
}

/**
 * Maps a single specification item (key → label/value pair).
 * Used by: ModelSpecification rows.
 */
function mapSpecItem(
  item: { key?: string | null; value?: string | null },
  index: number
): V2SpecificationItem {
  const label = str(item.key, "Specification");
  const value = str(item.value, "N/A");
  return { key: makeId(label, index), label, value, isAvailable: parseAvailability(value) };
}

/**
 * Maps key specification groups (e.g. Engine, Safety, Comfort).
 * Used by: ModelSpecification component.
 */
export function mapSpecifications(dto: WebsiteModelDetail): V2SpecificationSection[] {
  return (dto.keySpecifications || []).map((section, i) => ({
    id: makeId(str(section.attributeName, "section"), i),
    title: str(section.attributeName, "Specifications"),
    count: Number(section.itemCount) || (section.items?.length ?? 0),
    items: (section.items || []).map(mapSpecItem),
  }));
}

/**
 * Maps FAQ entries.
 * Used by: NewFaq component (reads `answerHtml` field).
 */
export function mapFaqs(dto: WebsiteModelDetail): V2Faq[] {
  return (dto.faqs || []).map((faq) => ({
    question: str(faq.question, "FAQ"),
    answerHtml: str(faq.answer), // renamed to match ModelFaq.answerHtml shape
  }));
}

/**
 * Maps all page metadata — SEO, feature flags, and raw IDs.
 * Matches ModelMeta structure for UI component compatibility.
 * Used by: generateMetadata in page.tsx, various components that read flags.
 */
export function mapMeta(dto: WebsiteModelDetail, modelName: string): V2Meta {
  const seo = dto.seoDetails;
  const exterior = dto.images?.exteriorImages?.length ?? 0;
  const interior = dto.images?.interiorImages?.length ?? 0;
  const colors = dto.images?.colorImages?.length ?? 0;

  return {
    seo: {
      title: str(seo?.metaTitle, modelName),
      description: str(seo?.metaDescription),
      keywords: str(seo?.metaKeywords),
      robots: Number(seo?.metaRobots) || 0,
      canonicalUrl: seo?.canonicalUrl ?? null,
      ogTitle: seo?.ogTitle ?? null,
      ogDescription: seo?.ogDescription ?? null,
      ogImage: seo?.ogImage ?? null,
      schemaJson: seo?.schemaJson ?? null,
    },
    flags: {
      isThreeSixtyAvailable: dto.isThreeSixtyAvailable === true,
      isWishlisted: false, // requires auth state — always false on SSR
      hasImages: exterior + interior + colors > 0,
      hasFeatures: (dto.specialFeatures?.length ?? 0) > 0,
      hasSpecifications: (dto.keySpecifications?.length ?? 0) > 0,
      hasFaqs: (dto.faqs?.length ?? 0) > 0,
    },
    rawIds: {
      modelId: Number(dto.id) || 0,
      brandId: Number(dto.brandId) || 0,
      categoryId: Number(dto.categoryId) || 0,
      subCategoryId: Number(dto.subCategoryId) || 0,
    },
  };
}
