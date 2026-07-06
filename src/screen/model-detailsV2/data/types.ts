export interface ModelDetailUIModel {
  basicInfo: ModelBasicInfo;
  content: ModelContent;
  pricing: ModelPricing;
  images: ModelImages;
  features: ModelFeature[];
  specifications: ModelSpecificationSection[];
  variants: ModelVariants;
  similarModels: SimilarModel[];
  compareData: ModelCompareData;
  recommendedModels: RecommendedModel[];
  faqs: ModelFaq[];
  meta: ModelMeta;
}

export interface ModelContent {
  descriptionHtml: string;
  descriptionText: string;
}

export interface ModelBasicInfo {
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

export interface ModelPricing {
  min: number | null;
  max: number | null;
  formattedMin: string;
  formattedMax: string;
  formattedRange: string;
  hasPrice: boolean;
}

export interface ModelImages {
  primary: ModelImage | null;
  exterior: ModelImage[];
  interior: ModelImage[];
  colors: ModelColorImage[];
  threeSixty: ModelImage[];
  hasExterior: boolean;
  hasInterior: boolean;
  hasColors: boolean;
  hasThreeSixty: boolean;
}

export interface ModelImage {
  src: string;
  rawPath: string;
  alt: string;
}

export interface ModelColorImage extends ModelImage {
  colorName: string;
  colorCode: string;
}

export interface ModelFeature {
  id: string;
  title: string;
  value: string | null;
  image: ModelImage | null;
}

export interface ModelSpecificationSection {
  id: string;
  title: string;
  count: number;
  items: ModelSpecificationItem[];
}

export interface ModelSpecificationItem {
  key: string;
  label: string;
  value: string;
  isAvailable: boolean | null;
}

export interface ModelVariants {
  fuelOptions: string[];
  transmissions: string[];
  items: ModelVariant[];
  total: number;
  hasVariants: boolean;
}

export interface ModelVariant {
  id: number;
  slug: string;
  name: string;
  fuelType: string;
  transmission: string;
  price: number | null;
  formattedPrice: string;
  hasPrice: boolean;
}

export interface SimilarModel {
  id: number;
  name: string;
  slug: string;
  image: ModelImage | null;
  pricing: ModelPricing;
  transmissions: string[];
  fuelTypes: string[];
  keyFeatures: ModelSpecificationItem[];
}

export interface ModelCompareData {
  items: ModelComparePair[];
  hasCompareData: boolean;
}

export interface ModelComparePair {
  current: ModelCompareItem;
  competitor: ModelCompareItem;
}

export interface ModelCompareItem {
  id: number;
  name: string;
  slug: string;
  variantSlug: string;
  image: ModelImage | null;
  pricing: ModelPricing;
  emiStart: number | null;
  formattedEmiStart: string;
}

export interface RecommendedModel extends ModelCompareItem {}

export interface ModelFaq {
  question: string;
  answerHtml: string;
}

export interface ModelMeta {
  seo: ModelSeo;
  flags: ModelFlags;
  rawIds: ModelRawIds;
}

export interface ModelSeo {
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

export interface ModelFlags {
  isThreeSixtyAvailable: boolean;
  isWishlisted: boolean;
  hasImages: boolean;
  hasFeatures: boolean;
  hasSpecifications: boolean;
  hasFaqs: boolean;
}

export interface ModelRawIds {
  modelId: number;
  brandId: number;
  categoryId: number;
  subCategoryId: number;
}

export interface ModelDetailMappingContext {
  categorySlug: string;
  stateId: number;
  imageBaseUrl?: string;
}
