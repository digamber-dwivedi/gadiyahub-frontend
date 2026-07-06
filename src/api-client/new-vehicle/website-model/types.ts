export interface WebsiteModelDetailParams {
  [key: string]: string | number;
  Slug: string;
  StateId: number;
}

export interface WebsiteModelSpecialFeature {
  key: string;
  value: string | null;
  imagePath: string | null;
}

export interface WebsiteModelKeySpecificationItem {
  key: string;
  value: string | null;
}

export interface WebsiteModelKeySpecification {
  attributeName: string;
  itemCount: number;
  items: WebsiteModelKeySpecificationItem[];
}

export interface WebsiteModelImage {
  imagePath: string;
  altText: string | null;
}

export interface WebsiteModelColorImage extends WebsiteModelImage {
  colorCode: string;
  colorName: string;
}

export interface WebsiteModelImages {
  exteriorImages: WebsiteModelImage[];
  interiorImages: WebsiteModelImage[];
  colorImages: WebsiteModelColorImage[];
}

export interface WebsiteModelVariant {
  id: number;
  slug: string;
  variantName: string;
  fuelType: string;
  transmission: string;
  price: number;
}

export interface WebsiteModelVariants {
  fuelOptions?: string[];
  transmissions?: string[];
  variants: WebsiteModelVariant[];
}

export interface WebsiteSimilarModelFeature {
  key: string;
  value: string | null;
}

export interface WebsiteSimilarModel {
  id: number;
  slug: string;
  name: string;
  minPrice: number;
  maxPrice: number;
  imagePath: string;
  transmissions: string[];
  fuelTypes: string[];
  keyFeatures: WebsiteSimilarModelFeature[];
}

export interface WebsiteCompareModelItem {
  id: number;
  slug: string;
  variantSlug: string;
  name: string;
  minPrice: number;
  maxPrice: number;
  imagePath: string;
  emiStart: number;
}

export interface WebsiteCompareModelPair {
  model: WebsiteCompareModelItem;
  compareModel: WebsiteCompareModelItem;
}

export interface WebsiteCompareSection {
  baseModel: WebsiteCompareModelItem;
  compareModels: WebsiteCompareModelItem[];
}

export interface WebsiteCityPriceRange {
  cityName: string;
  priceRange: string;
}

export interface WebsiteRecommendedModel {
  id: number;
  slug: string;
  variantSlug: string;
  name: string;
  minPrice: number;
  maxPrice: number;
  imagePath: string;
  emiStart: number;
}

export interface WebsiteFaq {
  question: string;
  answer: string;
}

export interface WebsiteSeoDetails {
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

export interface WebsiteModelDetail {
  id: number;
  name: string;
  slug: string;
  brandId: number;
  brandName?: string;
  categoryId: number;
  subCategoryId: number;
  minPrice: number;
  maxPrice: number;
  description: string;
  bodyType: string;
  isThreeSixtyAvailable: boolean;
  totalVariants: number;
  specialFeaturesCount?: number;
  specialFeatures: WebsiteModelSpecialFeature[];
  keySpecifications: WebsiteModelKeySpecification[];
  images: WebsiteModelImages;
  variants: WebsiteModelVariants;
  cityPriceRangeItems?: WebsiteCityPriceRange[];
  similarModels: WebsiteSimilarModel[];
  compareSection?: WebsiteCompareSection;
  /** @deprecated Use compareSection instead. Kept for backwards compatibility during transition. */
  compareModels?: WebsiteCompareModelPair[];
  recommendedModels?: WebsiteRecommendedModel[];
  electricVehicles?: WebsiteCompareModelItem[];
  hybridVehicles?: WebsiteCompareModelItem[];
  faqs: WebsiteFaq[];
  seoDetails: WebsiteSeoDetails;
}
