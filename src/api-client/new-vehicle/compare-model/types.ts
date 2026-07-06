// api-client/new-vehicle/compare/types.ts

export type CompareModel = {
  id: number;

  // Current Model
  modelId: number;
  variantId: number;
  categoryId: number;
  modelName: string;

  emiStartFrom: number;
  modelMinPrice: number;
  modelMaxPrice: number;
  modelImage: string;

  // Compared Model
  compareModelId: number;
  compareVariantId: number;
  compareModelName: string;

  compareEmiStartFrom: number;
  compareModelMinPrice: number;
  compareModelMaxPrice: number;
  compareModelImage: string;
};
export interface CompareVariantSpecification {
  attributeId: number;
  attributeName: string;

  subAttributeId: number;
  subAttributeName: string;

  value: string;
}
export interface CompareVariantVehicle {
  variantId: number;
  variantName: string;
  slug: string;

  modelSlug: string;

  price: number;

  modelId: number;
  categoryId: number;

  modelName: string;
  modelImageUrl: string;

  spefications: CompareVariantSpecification[];
}
export interface CompareVariant {
  vehicles: CompareVariantVehicle[];
}
