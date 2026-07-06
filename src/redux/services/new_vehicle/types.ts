import { SpecificationItem } from "@/types";

// ✅ Common API Response Wrapper
export type ApiResponse<T> = {
  message: string[];
  succeeded: boolean;
  data: T;
  exception: any;
  code: number;
  totalpages: number;
  totalRecords: number;
};

// ✅ Category Type
export type Category = {
  imageUrl: string;
  id: number;
  name: string;
  description: string | null;
  imagePath: string;
  type: number;
  isActive: boolean;
};

// ✅ Brand Type
export type CategoryData = {
  id: number;
  name: string;
};

export type Brand = {
  id: number;
  name: string;
  logoPath?: string;
  isActive?: boolean;
  categoryIds?: number[];
  categories?: CategoryData[];
};

export type BrandItem = {
  id: number;
  name: string;
};
// ✅ Model Type
export type Model = {
  emi_StartFrom: number | undefined;
  maxPrice?: number;
  id: number;
  slug: string;
  name: string;
  brandId: number;
  categoryId?: number;
  categoryName: string;
  minPrice?: number;
  subCategoryId?: number;
  variantCount?: number;
  fuelType?: string;
  imagePath?: string;
  // Add more model-specific fields if needed
};

// ✅ Params for getting brands by multiple categories
export type BrandByCategoriesParams = {
  categoryIds: number[]; // passed as query param array
};

export type BrandParams = {
  Pageno: number;
  Pagesize: number;
  CategoryId?: number;
  SubCategoryId?: number;
};

// ✅ Params for getting brands by multiple categories
export type ModelByBrand_CategoriesParams = {
  brandId?: number; // passed as query param array
  categoryIds?: number[]; // passed as query param array
};
// ✅ Params for getting models filtered by brand/category
export type ModelByBrandParams = {
  id: number;
  categoryId?: number;
  subCategoryId?: number;
};

// ✅ Generic flexible web model params (search; pagination; filters)
export type WebModelsParams = {
  [key: string]: string | number | boolean | undefined;
  search?: string;
  pageno?: number;
  pageSize?: number;
  brandId?: number;
  categoryId?: number;
  subCategoryId?: number;
  isActive?: boolean;
  stateId?: number;
};

export type SubcategoryBy_CategoryParams = {
  categoryIds?: number;
};

// SubcategoryByCategory
export type SubcategoryByCategory = {
  id: number;
  name: string;
};

// webModelFilter
export type WebModelFilterParams = {
  PageNo: number; // Required
  PageSize: number; // Required
  CategoryId?: number;
  SubCategoryId?: number;
  BrandId?: number;
  Transmission?: number;
  FuelType?: number;
  MinPrice?: number;
  MaxPrice?: number;
  IsLatest?: boolean;
  IsPopular?: boolean;
  IsUpcoming?: boolean;
  StateId?: number;
  [key: string]: any;
};

export type WebModelFilterItem = {
  emi_StartFrom?: number;
  id: number;
  name: string;
  categoryName: string;
  categoryId: number;
  subCategoryId?: number;
  brandId?: number;
  Transmission?: number;
  FuelType?: number;
  slug: string;

  milage?: string; // ✅ FIX
  cc?: string; // ✅ same logic

  imagePath?: string;
  maxPrice?: number;
  minPrice?: number;
  totalVariants?: number;
  totalView?: number;
};

export type WebModelDetailParams = {
  id: number;
  stateId?: number;
};

export type CompareModelParams = {
  PageNo: number;
  PageSize: number;
  CategoryId?: number;
};

export type CompareModelItem = {
  modelId: number;
  modelName: string;
  modelMinPrice: number;
  modelMaxPrice: number;
  variantSlug: string;
  modelImage: string;
  compareModelId: number;
  compareModelName: string;
  compareVariantSlug: string;
  compareModelMinPrice: number;
  compareModelMaxPrice: number;
  compareModelImage: string;
};

export type enumLookupItem = {
  id: number;
  name: string;
  description?: string | null;
};

export type OnRoadPriceParams = {
  id: number;
  stateid: number;
};

export type onRoadPriceItem = {
  tcsPrice: number;
  stateName?: string;
  exShowroomPrice: number;
  fastTag?: number;
  hypothecation?: number;
  insuranceDurationMonths?: number;
  insurancePrice?: number;
  onRoadPrice?: number;
  rtoPrice?: number;
  rtoPricePercentage?: number;
  stateId?: number;
};

export type modelImagesItem = {
  data: {
    exterior: string[];
    interior: string[];
    color: {
      id: number;
      imagePath: string;
      color: string;
      colorCode: string;
    }[];
    threeSixty: {
      color: string;
      colorCode: string;
      images: string[];
    }[];
  };
  exception: any;
  code: number;
};

export type dealerPointFilterParams = {
  PageNumber: number; // Required
  PageSize: number; // Required
  CategoryId?: number;
  BrandId?: number;
  ModelId?: number;
  StateId?: number;
  DistrictId?: number;
  CityId?: number;
  Latitude?: number;
  Longitude?: boolean;
  RadiusInKm?: boolean;
};

export type dealerPointFilterItem = {
  id: number;
  name: string;
  email: string;
  phone: string;
  address?: string;
  brandName?: string;
  latitude?: string;
  longitude?: string;
  dealerCategories?: string[];
  dealerModels?: string[];
};

export type CompareModelsParams = {
  modelIds: number[];
};

export interface CompareModelsItem {
  find(arg0: (m: any) => boolean): any;
  id: number;
  modelName: string;
  modelImage: string;
}
[];

export type modelTractorHpParams = {
  PageNo?: number;
  PageSize?: number;
  MinimumHp?: number;
  MaximumHp?: number;
};

export type modelTractorHpItem = {
  id: number;
  slug: string;
  brandId?: number;
  categoryId?: number;
  subCategoryId?: number;
  totalVariants?: number;
  categoryName?: string;
  minPrice?: number;
  maxPrice?: number;
  powerValues?: number;
  imagePath?: string;
  name: string;
};

export type wishListItem = {
  id: number;
  price: number;
  displayName: string;
  imageUrl: string;
  createdAt: string;
  isVariant: boolean;
};

export type safetyRatingParams = {
  PageNo: number;
  PageSize: number;
  safetyRating: number;
};

