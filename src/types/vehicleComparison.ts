// types/vehicleComparison.ts

export interface Spec {
  attributeId: number;
  attributeName: string;
  subAttributeId: number;
  subAttributeName: string;
  value: string;
}

export interface CompareVehicle {
  variantId: number;
  variantSlug: string;
  variantName: string;
  price: number;
  modelId: number;
  modelName: string;
  modelImageUrl: string;
  spefications: Spec[];
}

export interface CompareData {
  vehicles: CompareVehicle[];
}
