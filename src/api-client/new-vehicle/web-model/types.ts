/* =====================================================
   🔹 BASE / SHARED INTERFACES (NO DUPLICATION)
===================================================== */

import { ImageItem } from "@/types";

export interface BaseIdentity {
  id: number;
  slug: string;
  variantSlug?: string;
  name: string;
  categoryName: string;
}

export interface CategoryInfo {
  brandId: number;
  categoryId: number;
  subCategoryId: number;
}

export interface PriceInfo {
  minPrice: number;
  maxPrice?: number;
  totalVariants: number;
}

export interface EngineInfo {
  milage: string | null;
  cc: string | null;
}

/* =====================================================
   🔹 SEO & COLOR
===================================================== */

export interface SeoMeta {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
}

export interface ColorImage {
  id: number;
  imagePath: string;
  color: string;
  colorCode: string;
}

/* =====================================================
   🔹 VEHICLE MODEL – FULL DETAILS PAGE
===================================================== */

export interface VehicleModel extends BaseIdentity, CategoryInfo {
  modelId: number;

  category: string;
  bodyType: string;

  minimumPrice: number;
  maximumPrice: number;
  totalVariants: number;

  isWishList: boolean;
  isThreeSixty: boolean;

  description: string;

  longDescriptionHtml: string;

  exteriorImages: ImageItem[];
  interiorImages: ImageItem[];

  seo: SeoMeta;
  colorImages: ColorImage[];
}

/* =====================================================
   🔹 SIMILAR VEHICLE CARD
===================================================== */

export interface SimilarModelList
  extends BaseIdentity, CategoryInfo, EngineInfo {
  imagePath: string;
  minPrice: number;
  totalVariants: number;
}

/* =====================================================
   🔹 VEHICLE OVERVIEW (TOP SECTION)
===================================================== */

export interface VehicleModelOverview
  extends BaseIdentity, CategoryInfo, EngineInfo {
  brandName: string;
  categoryName: string;
  subCategoryName: string;
  imagePath: string | null;
  minPrice: number;
  maxPrice: number;
}

/* =====================================================
   🔹 SEARCH / LISTING PAGE MODEL
===================================================== */

export interface VehicleModelSearch
  extends BaseIdentity, CategoryInfo, EngineInfo, PriceInfo {
  variantId: number;
  imagePath: string;
  emi_StartFrom: number;
}

export interface VehicleFilterParams {
  [key: string]: string | number | boolean | undefined;

  pageno?: number;
  pagesize?: number;

  categoryId?: number;
  subCategoryId?: number;
  brandId?: number;

  transmission?: number;
  fuelType?: number;

  minPrice?: number;
  maxPrice?: number;

  isLatest?: boolean;
  isPopular?: boolean;
  isUpcoming?: boolean;
  isTopSelling?: boolean;
  isElectric?: boolean;
}
