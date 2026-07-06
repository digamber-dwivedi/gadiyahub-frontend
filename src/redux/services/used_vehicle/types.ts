// ✅ Common API Response Wrapper
export type ApiResponse<T> = {
  message: string[];
  succeeded: boolean;
  data: T;
  exception: any;
  code: number;
  pageNo: number;
  totalpages: number;
};

 
export type similarVehicleParams = {
  currentVehicleId: string;
  categoryId: number;
  amount?: number;
  fuelType?: string;
};

export type similarVehicleItem = {
  id: number;
  userId: number;
  categoryId?: number;
  subCategoryId?: number;
  brandId?: number;
  modelId?: number;
  variantId?: number;
  ownerName?: string;
  videoUrl?: string;
  description?: string;
  stateName?: string;
  districtName?: string;
  cityName?: string;
  amount?: number;
  odometerReading?: number;
  color?: string;
  rcNumber?: number;
  bodyType?: string;
  fuelType?: string;
  normsType?: string;
  makerModel?: string;
  makerDescription?: string;
  manufacturingDateFormatted?: string;
  imageUrl?: string;
  isRecommended?: boolean;
};

export type filterTabItem = {
  makerModels: string[];
  makerDescriptions: string[];
  vehicleCategories: string[];
  colors?: string[];
  fuelTypes?: string[];
  bodyTypes?: string[];
  seatCapacities?: string[];
  ownerNumbers?: string[];
  minPrice?: number;
  maxPrice?: number;
  minOdometer?: number;
  maxOdometer?: number;
  minManufactureYear?: number;
  maxManufactureYear?: number;
};

export type filterVehicleParams = {
  pageNo: number;
  pageSize: number;
  categoryId?: number;
  subCategoryId?: number;
  brandId?: number;
  modelId?: number;
  variantId?: number;
  latitude?: number;
  longitude?: number;
  radiusInKm?: number;
  seatCapacity?: string;
  ownerNumber?: string;
  minPrice?: number;
  maxPrice?: number;
  minOdometer?: number;
  maxOdometer?: number;
  minManufactureYear?: number;
  maxManufactureYear?: number;
  color?: string;
  fuelType?: string;
  bodyType?: string;
  sortBy?: string;
  isDescending?: boolean;
  vehicleCategory?: string;
  makerDescription?: string;
  makerModel?: string;
  category?: string;
  [key: string]: any;
};

export type filterVehicleItem = {
  id?: string;
  userId?: string;
  brandId?: number;
  modelId?: number;
  variantId?: number;
  categoryId?: number;
  videoUrl?: string;
  subCategoryId?: number;
  ownerName?: string;
  description?: string;
  stateName?: string;
  districtName?: string;
  cityName?: string;
  amount?: number;
  odometerReading?: number;
  color?: string;
  rcNumber?: string;
  bodyType?: string;
  fuelType?: string;
  normsType?: string;
  makerModel?: string;
  makerDescription?: string;
  manufacturingDateFormatted?: number;
  imageUrl?: string;
  isRecommended?: boolean;
};

export type FilterPayload = {
  stateName?: string;
  cityName?: string;
  minPrice?: number;
  maxPrice?: number;
  color?: string;
  fuelType?: string;
  category?: string;
  makerDescription?: string;
  pageNo: number;
  pageSize: number;
};

export type PremiumDealerRequest = {
  filters: FilterPayload;
};


export type userVehicleParams = {
  PageNo: number;
  PageSize: number;
};

export type vehicleEditByUserItem = {
  id: string;
  userRole: string | null;
  userId: string;
  name: string | null;
  videoUrl: string;
  description: string;
  ownerName: string;
  fatherName: string;
  presentAddress: string;
  permanentAddress: string;
  mobileNumber: string | null;
  amount: number;
  odometerReading: number;
  locationTypeId: string | null;
  locationId: string | null;
  longitude: number | null;
  latitude: number | null;
  rcNumber: string;
  ownerNumber: string;
  isSold: boolean;
  isActive: boolean;
  imageUrls: string[];
  fuelType?: string;
  manufacturingDateFormatted?: number;
};
export type updateUsedVehicleParams = {
  id: string;
  VideoUrl?: string;
  Description?: string;
  Amount?: number;
  OdometerReading?: number;
};

export type usedVehicleImageParams = {
  VehicleId: string;
  Images: string[];
};

export type UsedVehicleMediaResponse = {
  id: string;
  imageUrl: string;
  isPrimary: boolean;
  vehicleId: string;
};

export type getUsedVehicleImageParams = {
  images: UsedVehicleMediaResponse[];
  video: {
    videoUrl: string;
  };
};
