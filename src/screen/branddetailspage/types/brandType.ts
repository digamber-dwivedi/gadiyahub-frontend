
import { IconType } from "react-icons";
export interface BrandStat {
  id: number;
  value: string;
  label: string;
}

export interface BrandHeroData {
  logo: string;
  title: string;
  tagline: string;
  description: string;
  stats: BrandStat[];
}

export type Vehicle = {
  id: number;
  name: string;
  price: string;
  image: string;
};

export type WhoBuyItemType = {
  id: number;
  title: string;
  description: string;
  icon: IconType;
};

// types/whoBuyCard.ts
export interface WhoBuyCardProps {
  id: number;
  image: string;
}


export interface BrandVehicleItem {
  id: number;
  name: string;
  subCategory: string;
  price: string;
  emi: string;
  image: string;
}

export interface BrandVehicleCollection {
  [key: string]: BrandVehicleItem[];
}



// types/bestSeller.ts

export interface BestSellerFeature {
  id: number;
  label: string;
}

export interface BestSellerCar {
  id: number;
  title: string;
  image: string;
  price: string;
  features: BestSellerFeature[];
  tag?: string;
}

export interface ModelReviewItem {
  id: number;
  title: string;
  description: string;
  image: string;
}

export type VehicleCategory = "highResale" | "lowResale";

export interface BrandVehicle {
  id: string;
  name: string;
  price: string;
  image: string;
  category: VehicleCategory;
  link: string;
}

// types/brandType.ts
export type RivalBrand = {
  id: number;
  name: string;
  image: string;
  link: string;
};

// types/image types.ts
export interface ImageCategory {
  id: number;
  title: string;
  image: string;
}

export interface ImagesCardType {
  id: number;
  name: string;
  totalImages: number;
  thumbnail: string;
  slug: string;
  categories: ImageCategory[];
}

export type TabItem = {
  label: string;
  value: string;
};

export interface BrandFeatureTab {
  id: string;
  label: string;
}

export interface BrandFeatureTabsProps {
  tabs: BrandFeatureTab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
}

export interface VehicleFeature {
  id: number;
  name: string;
  transmission: string;
  fuelType: string;
  engineCapacity: string;
  roof: string;
  safety: string[];
  seatingCapacity: string;
  image: string;
  minPrice: string;
  maxPrice: string;
}

// data/priceFilterMapping.ts

export interface FilterConfig {
  field: string;
  type?: "string" | "range";
}

export const PRICE_TAB_MAPPING: Record<string, FilterConfig> = {
  price: { field: "price", type: "range" },
  emi:   { field: "emi",   type: "range" },
};