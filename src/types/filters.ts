export interface WebModelFilterParams {
  PageNo: number;
  PageSize: number;
  IsLatest?: boolean;
  IsPopular?: boolean;
  IsUpcoming?: boolean;
  StateId?: number;
}

export type Selection = {
  Category?: string[];
  "Sub Category"?: string[];
  Brand?: string[];
  "Fuel Type"?: string[];
  Transmission?: string[];
  Color?: string[];
  BodyType?: string[];
  SeatCapacity?: string[];
  OwnerNumber?: string[];
};

export type FilterParams = {
  PageNo: number;
  PageSize: number;
  CategoryId?: number;
  SubCategoryId?: number;
  BrandId?: number;
  FuelType?: number;
  Transmission?: number;
  Color?: string;
  BodyType?: number;
  SeatCapacity?: number;
  OwnerNumber?: number;
};

// types.ts
export interface usedFilterParams {
  pageNo: number;
  pageSize: number;
  CategoryId?: number;
  SubCategoryId?: number;
  BrandId?: number;
  modelId?: number;
  Color?: string;
  FuelType?: string;
  BodyType?: string;
  seatCapacity?: string;
  OwnerNumber?: string;
  minPrice?: number;
  maxPrice?: number;
  minOdometer?: number;
  maxOdometer?: number;
  minManufactureYear?: number;
  maxManufactureYear?: number;
  Category?: string;
  SubCategory?: string;
  Brand?: string;
  Model?: string;
  vehicleCategories?: string;
  makerDescriptions?: string;
  makerModels?: string;
  vehicleCategory?: string;
  makerDescription?: string;
  makerModel?: string;
  category?: string;
}

export interface usedSelection {
  Category?: string[];
  "Sub Category"?: string[];
  Brand?: string[];
  Models?: string[];
  "Fuel Type"?: string[];
  "Seat Capacity"?: string[];
  Color?: string[];
  "Body Type"?: string[];
  "Owner Number"?: string[];
  minPrice?: string[];
  maxPrice?: string[];
  minOdometer?: string[];
  maxOdometer?: string[];
  minManufactureYear?: string[];
  maxManufactureYear?: string[];
  "Vehicle Categories"?: string[];
  "Maker Descriptions"?: string[];
  "Maker Models"?: string[];
}

export type Filter = {
  label: string;
  options: string[];
};

export interface FilterItem {
  label: string;
  options: string[];
}

export interface FilterSidebarProps {
  filters: FilterItem[];
  onSelectionChange?: (selected: Record<string, string[]>) => void;
  priceRangeLimits: [number, number];
  priceRangeSelected: [number, number];
  kmRangeLimits: [number, number];
  kmRangeSelected: [number, number];
  yearRangeLimits: [number, number];
  yearRangeSelected: [number, number];
  isNewVehicle?: boolean;
  selectedValues?: usedFilterParams;
}

export interface newFilterParams {
  pageNo: number;
  pageSize: number;
  CategoryId?: number;
  SubCategoryId?: number;
  BrandId?: number;
  modelId?: number;
  FuelType?: string;
  Transmission?: string;
  seatCapacity?: string;
  minPrice?: number;
  maxPrice?: number;
  Category?: string;
  SubCategory?: string;
  Brand?: string;
  Model?: string;
}
