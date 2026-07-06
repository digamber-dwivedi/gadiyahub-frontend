// api-client/new-vehicle/variants/types.ts
export interface VehicleVariant {
  id: number;
  slug: string;
  variantName: string;
  imagePath: string | null;
  vehicleModelId: number;
  brandId: number;
  categoryId: number;
  subCategoryId: number;
  fuelType: string;
  transmission: string;
  price: number;
}

export interface VariantFeature {
  id?: number;
  key?: string;
  value?: string | null;
  imagePath?: string | null;
}

export interface VariantListItem extends VehicleVariant {
  viewCount: number;
  variantFeatures: VariantFeature[];
}

export interface OnRoadPrice {
  stateId: number;
  stateName: string;
  exShowroomPrice: number;
  rtoPrice: number;
  rtoPricePercentage: number;
  insurancePrice: number;
  insuranceDurationMonths: number;
  hypothecation: number;
  tcsPrice: number;
  fastTag: number;
  onRoadPrice: number;
}
export interface VehicleVariantDetail {
  id: number;
  slug: string;
  variantName: string;
  vehicleModelId: number;
  brandId: number;
  description: string | null;
  categoryId: number;
  categoryName: string;
  subCategoryId: number;
  subCategoryName: string;
  viewCount: number;
  fuelType: string;
  transmission: string | null;
  price: number;
  isInWishList: boolean;
  spefications: VariantSpecification[];
  variantSpecialFeatures: any[];
  exteriorImages: string[];
  interiorImages: string[];
  colorImages: string[];
  seo: SeoMeta;
}
export interface SeoMeta {
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string;
}

export interface VariantSpecification {
  attributeId: number;
  attributeName: string;
  subAttributeId: number;
  subAttributeName: string;
  value: string;
}
