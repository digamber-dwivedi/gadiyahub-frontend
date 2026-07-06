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

export interface FiltersSidebarProps {
  initialLoading?: boolean;
  isElectric: boolean;
  filters: Filters;
  setFilters: React.Dispatch<React.SetStateAction<Filters>>;
  categories: FilterItem[];
  subcategories: FilterItem[];
  brands: FilterItem[];
  fuels: FilterItem[];
  transmissions: FilterItem[];
  clearAll: () => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export interface FilterDropdownProps {
  name: string;
  items: FilterItem[];
  selected?: FilterItem;
  onSelect: (item: FilterItem) => void;
  onClear: () => void;
  dependency?: string;
}

export interface CarGridProps {
  cars: WebModelFilterItem[];
  fullRowsOnly?: boolean;
  loading?: boolean;
}

export interface newCarCardProps {
  id: number;
  categoryName: string;
  slug: string;
  name: string;
  minPrice: number;
  maxPrice: number;
  imagePath: string;
  milage?: number;
  cc?: number;
  totalVariants: number;
  emi_StartFrom?: number;
}
