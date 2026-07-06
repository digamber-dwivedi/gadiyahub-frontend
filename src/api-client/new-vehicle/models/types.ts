import type { ColourSwatchItem } from "@/v2/domains/newVehicle/types/colours.types";

export interface VehicleModelFeature {
  id: number;
  modelId: number;

  key: string;
  value: string | null;

  imagePath: string | null;
}
export interface VehicleModel {
  id: string;
  name: string;
  slug: string;
  brandName: string;
  categoryName: string;
  startingPrice?: number;
}

export interface VehicleImageItem {
  imagePath: string;
  altText: string;
}

export interface VehicleSpecialFeature {
  key: string;
  value: string | null;
  imagePath: string;
}

export interface VehicleColorImage {
  id: number;
  imagePath: string;
  color: string;
  colorCode: string;
}

export interface VehicleThreeSixty {
  color: string;
  colorCode: string;
  images: string[];
}

/** Shape of each item in the `similarVehicleImages` array from the images API */
export interface VehicleSimilarVehicleImage {
  id: number;
  name: string;
  slug: string;
  thumbnailImage: string;
  exteriorImage: string;
  interiorImage: string;
  totalImages: number;
}

/** A single vehicle item inside the images API compareSection */
export interface VehicleImagesCompareItem {
  id: number;
  slug: string;
  variantSlug: string;
  name: string;
  minPrice: number;
  maxPrice: number;
  imagePath: string;
  emiStart: number;
}

/** compareSection shape in the images API response */
export interface VehicleImagesCompareSection {
  baseModel: VehicleImagesCompareItem;
  compareModels: VehicleImagesCompareItem[];
}

export interface VehicleImages {
  /** Swatches may be absent in the images API — derived from color[] in the mapper */
  swatches?: ColourSwatchItem[];
  header: {
    id: number;
    modelName: string;
    priceRange: string;
    rating: number;
    reviewCount: number;
    thumbnail: string;
    description: string;
    emi_Start: string;
  };

  exterior: VehicleImageItem[];
  interior: VehicleImageItem[];
  color: VehicleColorImage[];
  threeSixty: VehicleThreeSixty[];
  specialFeatures: VehicleSpecialFeature[];
  similarVehicleImages?: VehicleSimilarVehicleImage[];
  compareSection?: VehicleImagesCompareSection;
}
