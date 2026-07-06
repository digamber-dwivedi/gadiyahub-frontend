// ── Raw API Response Types ──────────────────────────────────────────────────

export interface ModelSpecsApiHeader {
  id: number;
  modelName: string;
  priceRange: string;
  rating: number;
  reviewCount: number;
  thumbnail: string;
  description: string;
  emi_Start: string;
}

export interface ModelSpecsApiFeature {
  key: string;
  value: string | null;
  imagePath: string;
}

export interface ModelSpecsApiSpecItem {
  label: string;
  value: string;
}

export interface ModelSpecsApiSpecGroup {
  groupName: string;
  items: ModelSpecsApiSpecItem[];
}

/** Vehicle inside a feature-tab sub-tab */
export interface ModelSpecsApiFeatureTabVehicle {
  id: number;
  slug: string;
  variantSlug: string;
  name: string;
  minPrice: number;
  maxPrice: number;
  imagePath: string | null;
  emiStart: number | null;
}

export interface ModelSpecsApiFeatureSubTab {
  name: string;
  count: number;
  vehicles: ModelSpecsApiFeatureTabVehicle[];
}

export interface ModelSpecsApiFeatureTab {
  name: string;
  filterType: string;
  subTabs: ModelSpecsApiFeatureSubTab[];
}

/** compareSection item — consistent shape across all model pages */
export interface ModelSpecsApiCompareItem {
  id: number;
  slug: string;
  variantSlug: string;
  name: string;
  minPrice: number;
  maxPrice: number;
  imagePath: string;
  emiStart: number;
}

export interface ModelSpecsApiCompareSection {
  baseModel: ModelSpecsApiCompareItem;
  compareModels: ModelSpecsApiCompareItem[];
}

/** SEO metadata block */
export interface ModelSpecsApiSeo {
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

export interface ModelSpecsApiResponse {
  header: ModelSpecsApiHeader;
  features: ModelSpecsApiFeature[];
  variantName: string;
  keySpecs: ModelSpecsApiSpecItem[];
  keyFeatures: ModelSpecsApiSpecItem[];
  specifications: ModelSpecsApiSpecGroup[];
  exteriorImages: GalleryImageItem[];
  interiorImages: GalleryImageItem[];
  featureTabs?: ModelSpecsApiFeatureTab[];
  compareSection?: ModelSpecsApiCompareSection;
  faqs?: { question: string; answer: string }[];
  seo?: ModelSpecsApiSeo;
}

// ── Mapped UI Types ─────────────────────────────────────────────────────────

export interface SpecsFeatureImage {
  src: string;
  rawPath: string;
  alt: string;
}

/** Matches ModelFeature from @/screen/model-detailsV2/data/types */
export interface SpecsFeatureItem {
  id: string;
  title: string;
  value: string | null;
  image: SpecsFeatureImage | null;
}

export interface SpecsKeySpecItem {
  label: string;
  value: string;
}

export interface SpecsKeyFeatureItem {
  label: string;
  available: boolean;
}

/** Matches SpecificationItem from @/types/cardTypes */
export interface SpecsTabItem {
  attributeName: string;
  subAttributeName: string;
  value: string;
}
export interface GalleryImageItem {
  altText: string;
  imagePath: string;
}
/** Vehicle card inside a feature tab */
export interface SpecsFeatureTabVehicle {
  id: number;
  slug: string;
  name: string;
  /** Fully-resolved absolute image URL */
  imagePath: string;
  minPrice: number;
  maxPrice: number;
  emiStart: number;
}

/**
 * Sub-tab inside a main feature tab.
 * `id` and `label` are pre-formatted for `BrandFeatureTabs` component.
 */
export interface SpecsFeatureSubTab {
  /** String index — used as `id` by BrandFeatureTabs */
  id: string;
  /** Formatted label, e.g. "Under 143 (11)" */
  label: string;
  /** Original sub-tab name */
  name: string;
  count: number;
  vehicles: SpecsFeatureTabVehicle[];
}

/**
 * Main feature tab.
 * `id` and `label` are pre-formatted for `UnderLineTabs` component.
 */
export interface SpecsFeatureTab {
  /** String index — used as `value` by UnderLineTabs */
  id: string;
  /** Same as `name` — used as `label` by UnderLineTabs */
  label: string;
  name: string;
  subTabs: SpecsFeatureSubTab[];
}

/**
 * Pre-built compare row for VehicleComparison.initialComparisons.
 * Consistent shape with PriceCompareRow / ColourCompareRow.
 */
export interface SpecsCompareRow {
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

/** Mapped SEO for generateMetadata */
export interface SpecsPageSeo {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
  canonicalUrl: string | null;
  ogTitle: string | null;
  ogDescription: string | null;
  ogImage: string | null;
}

export interface V2SpecificationPageData {
  header: ModelSpecsApiHeader;
  modelName: string;
  description: string;
  variantName: string;
  features: SpecsFeatureItem[];
  exteriorImages: GalleryImageItem[];
  interiorImages: GalleryImageItem[];
  keySpecs: SpecsKeySpecItem[];
  keyFeatures: SpecsKeyFeatureItem[];
  specifications: Record<string, SpecsTabItem[]>;
  /** Feature tabs (main → sub → vehicles). First tab + first sub-tab pre-loaded via SSR. */
  featureTabs: SpecsFeatureTab[];
  /** Pre-built compare rows for VehicleComparison */
  compareRows: SpecsCompareRow[];
  faqs: { question: string; answer: string }[];
  seo: SpecsPageSeo | null;
}
