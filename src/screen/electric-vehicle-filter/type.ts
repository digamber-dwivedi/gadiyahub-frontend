import { WebModelFilterItem } from "@/redux/services/new_vehicle/types";

export interface FilterItem {
  id: number;
  name: string;
}

export interface Filters {
  category?: FilterItem;
  subcategory?: FilterItem;
  brand?: FilterItem;
  fuel?: FilterItem;
  transmission?: FilterItem;
  price: [number, number];
}

export type ObjectFilterKeys = Exclude<keyof Filters, "price">;

export interface FiltersSideProps {
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
  categories: FilterItem[];
  subcategories: FilterItem[];
  brands: FilterItem[];
  clearAll: () => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export interface CarGridProps {
  cars: WebModelFilterItem[];
  fullRowsOnly?: boolean;
  loading?: boolean;
}

export interface ElectricCarCardProps {
  id: number;
  categoryName: string;
  slug: string;
  name: string;
  minPrice: number;
  maxPrice: number;
  imagePath: string;
  milage: number;
  cc: number;
  totalVariants: number;
  emi_StartFrom?: number;

}
