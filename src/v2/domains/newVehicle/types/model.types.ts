/**
 * @file model.types.ts
 * @description V2 UI-friendly types for the Model Detail page.
 *
 * These are NOT API DTOs — they are mapped, clean representations
 * consumed by the UI layer.
 *
 * Independently defined from old types, but structurally identical to
 * `ModelDetailUIModel` so they are compatible with existing UI components
 * via TypeScript's structural (duck) typing — no casting required.
 *
 * Context: New Vehicle Microservice — Model Detail aggregate.
 * Runs on: Both SERVER (mappers produce these) and CLIENT (components read them).
 */

/* ─────────────────────────────────────────────
   TOP-LEVEL PAGE DATA
   Returned by the SSR loader (getModelPage.ts)
───────────────────────────────────────────── */

/** Shared shape for vehicle slider items (EV and Hybrid sections) */
export interface V2VehicleSliderItem {
  slug: string;
  name: string;
  categoryName: string;
  imagePath: string;
  minPrice: number;
  maxPrice: number;
  emi_StartFrom: number;
}

/** Simple city-price summary from the model detail response */
export interface V2CityPriceRange {
  cityName: string;
  priceRange: string;
}

/**
 * Pre-mapped component data computed SERVER-SIDE in getModelPage.ts.
 * These are the exact prop shapes expected by each UI component.
 * Computed on the server so ModelDetailPageV2 (client) never imports mappers.ts —
 * that import was the root cause of the react-server-dom-webpack-client error.
 */
export interface V2PreMappedData {
  /**
   * Full ModelDetailUIModel-compatible object.
   * Passed to components that accept the full model:
   * ModelSpecification, SimilarVehicles, ModelCompareSection.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  modelUIModel: any;

  /** For VehicleImageGallery: exterior/interior/color image arrays */
  galleryData: {
    exteriorImages: Array<{ imagePath: string; altText: string | null }>;
    interiorImages: Array<{ imagePath: string; altText: string | null }>;
    colorImages: Array<{ color: string; colorCode: string; imagePath: string }>;
  };

  /** For ModelDetailsCard: name, price, bodyType, totalVariants, etc. */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  cardData: any;

  /** For VariantList: flat array of variant rows */
  variants: Array<{
    id: number;
    slug: string;
    variantName: string;
    imagePath: null;
    vehicleModelId: number;
    brandId: number;
    categoryId: number;
    subCategoryId: number;
    fuelType: string;
    transmission: string;
    price: number;
  }>;

  /** For ColorImages: color swatch + image path array */
  colors: Array<{ color: string; colorCode: string; imagePath: string }>;

  /** For RecommendedVehicles: vehicle card data */
  recommendedVehicles: Array<{
    id: number;
    slug: string;
    name: string;
    categoryName: string;
    imagePath: string;
    minPrice: number;
    maxPrice: number;
    emi_StartFrom: number;
  }>;

  /** For ElectricVehicleSlider: EV cards from model detail response */
  electricVehicles: V2VehicleSliderItem[];

  /** For HybridVehicles: hybrid vehicle cards from model detail response */
  hybridVehicles: V2VehicleSliderItem[];

  /** Simple city-wise price range summary */
  cityPriceRangeItems: V2CityPriceRange[];
}

/** Full SSR payload for the model detail page */
export interface V2ModelPageData {
  modelDetail: V2ModelDetail;
  expertData: V2ExpertData | undefined;
  routeContext: V2RouteContext;
  /**
   * Pre-mapped component-specific data (computed server-side).
   * Allows ModelDetailPageV2 to render without importing any mapper functions.
   */
  preMapped: V2PreMappedData;
}

export interface V2RouteContext {
  slug: string;
  category: string;
  stateId: number;
}

/* ─────────────────────────────────────────────
   CORE MODEL DETAIL
   Structurally compatible with ModelDetailUIModel
───────────────────────────────────────────── */

export interface V2ModelDetail {
  basicInfo: V2BasicInfo;
  content: V2Content;
  pricing: V2Pricing;
  images: V2ModelImages;
  features: V2Feature[];
  specifications: V2SpecificationSection[];
  variants: V2Variants;
  cityPriceRangeItems: V2CityPriceRange[];
  similarModels: V2SimilarModel[];
  compareData: V2CompareData;
  recommendedModels: V2RecommendedModel[];
  electricVehicles: V2VehicleSliderItem[];
  hybridVehicles: V2VehicleSliderItem[];
  faqs: V2Faq[];
  meta: V2Meta;
}

/* ─── Basic info ─── */

/** Model identity, brand, and category — used by most components */
export interface V2BasicInfo {
  id: number;
  name: string;
  slug: string;
  brandId: number;
  brandName: string | null;
  categoryId: number;
  categoryName: string | null;
  categorySlug: string;
  subCategoryId: number;
  bodyType: string;
}

/* ─── Content ─── */

/** HTML + plain-text description */
export interface V2Content {
  descriptionHtml: string;
  descriptionText: string;
}

/* ─── Pricing ─── */

/** Formatted price range — used by ModelDetailsCard, StickySidebar */
export interface V2Pricing {
  min: number | null;
  max: number | null;
  formattedMin: string;
  formattedMax: string;
  formattedRange: string;
  hasPrice: boolean;
}

/* ─── Images ─── */

/** All image groups — used by VehicleImageGallery, VehicleImage, ColorImages */
export interface V2ModelImages {
  primary: V2Image | null;
  exterior: V2Image[];
  interior: V2Image[];
  colors: V2ColorImage[];
  threeSixty: V2Image[];
  hasExterior: boolean;
  hasInterior: boolean;
  hasColors: boolean;
  hasThreeSixty: boolean;
}

export interface V2Image {
  src: string;
  rawPath: string;
  alt: string;
}

export interface V2ColorImage extends V2Image {
  colorName: string;
  colorCode: string;
}

/* ─── Features ─── */

/** Special feature with optional icon image — used by SpecialFeatures */
export interface V2Feature {
  id: string;
  title: string;
  value: string | null;
  image: V2Image | null;
}

/* ─── Specifications ─── */

export interface V2SpecificationSection {
  id: string;
  title: string;
  count: number;
  items: V2SpecificationItem[];
}

export interface V2SpecificationItem {
  key: string;
  label: string;
  value: string;
  isAvailable: boolean | null;
}

/* ─── Variants ─── */

/** Variant list with filter metadata — used by VariantList */
export interface V2Variants {
  fuelOptions: string[];
  transmissions: string[];
  items: V2VariantItem[];
  total: number;
  hasVariants: boolean;
}

export interface V2VariantItem {
  id: number;
  slug: string;
  name: string;
  fuelType: string;
  transmission: string;
  price: number | null;
  formattedPrice: string;
  hasPrice: boolean;
}

/* ─── Similar models ─── */

export interface V2SimilarModel {
  id: number;
  name: string;
  slug: string;
  image: V2Image | null;
  pricing: V2Pricing;
  transmissions: string[];
  fuelTypes: string[];
  keyFeatures: V2SpecificationItem[];
}

/* ─── Compare ─── */

/** Structurally matches ModelCompareData for UI compatibility */
export interface V2CompareData {
  items: V2ComparePair[];
  hasCompareData: boolean;
}

export interface V2ComparePair {
  current: V2CompareItem;
  competitor: V2CompareItem;
}

export interface V2CompareItem {
  id: number;
  name: string;
  slug: string;
  variantSlug: string;
  image: V2Image | null;
  pricing: V2Pricing;
  emiStart: number | null;
  formattedEmiStart: string;
}

/** Recommended model card — same shape as compare item */
export interface V2RecommendedModel extends V2CompareItem {}

/* ─── FAQs ─── */

/** Matches ModelFaq — answerHtml used by NewFaq component */
export interface V2Faq {
  question: string;
  /** Answer as HTML string — rendered via dangerouslySetInnerHTML in NewFaq */
  answerHtml: string;
}

/* ─── Meta ─── */

/** Page metadata — matches ModelMeta for full structural compatibility */
export interface V2Meta {
  seo: V2Seo;
  flags: V2Flags;
  rawIds: V2RawIds;
}

export interface V2Seo {
  title: string;
  description: string;
  keywords: string;
  robots: number;
  canonicalUrl: string | null;
  ogTitle: string | null;
  ogDescription: string | null;
  ogImage: string | null;
  schemaJson: string | null;
}

export interface V2Flags {
  isThreeSixtyAvailable: boolean;
  isWishlisted: boolean;
  hasImages: boolean;
  hasFeatures: boolean;
  hasSpecifications: boolean;
  hasFaqs: boolean;
}

export interface V2RawIds {
  modelId: number;
  brandId: number;
  categoryId: number;
  subCategoryId: number;
}

/* ─────────────────────────────────────────────
   EXPERT INSIGHTS (Blog Microservice)
   Used by: ExpertsInsights component
───────────────────────────────────────────── */

export interface V2ExpertData {
  contentId: string;
  entityType: number;
  entityId: number;
  tabs: V2ExpertTab[];
  firstSection: V2ExpertSection | null;
}

export interface V2ExpertTab {
  sectionId: string;
  title: string;
  slug: string;
  displayOrder: number;
}

export interface V2ExpertSection {
  id: string;
  title: string;
  slug: string;
  body: string;
  displayOrder: number;
}
