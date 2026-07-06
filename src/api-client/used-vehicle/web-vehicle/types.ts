export type UsedVehicleQuery = {
  "Request.Page"?: number;
  "Request.PageSize"?: number;
  "Request.CategoryId"?: string; // uuid
  "Request.Latitude"?: number;
  "Request.Longitude"?: number;
  "Request.RadiusKm"?: number;
  "Request.StateId"?: number;
  "Request.DistrictId"?: number;
  "Request.CityId"?: number;
  "Request.Brand"?: string;
  "Request.Model"?: string;
  "Request.BodyType"?: string;
  "Request.FuelType"?: string;
  "Request.Color"?: string;
  "Request.Year"?: number;
  "Request.DealerRole"?: string;
  "Request.MinPrice"?: number;
  "Request.MaxPrice"?: number;
};
export type UsedVehicleList = {
  id: string;
  categoryId: string;
  slug: string;
  brand: string;
  model: string;
  price: number;
  distanceKm: number;
  imageUrl: string;
  year: number;
  fuelType: string;
  color: string | null;
  bodyType: string | null;
  createdAt: string; // ISO date string
};
export interface VehicleLocationInfo {
  villageOrCity: string | null;
  district: string;
  state: string;
  pincode: string | null;
  displayAddress: string;
}

export interface SeoInfo {
  title: string;
  description: string;
  keywords: string;
}

export interface VehicleDetails {
  vehicleId: string;
  dealerId: string;
  homeStateId: number;
  districtId: number;
  cityId: number;
  categoryId: string;
  slug: string;
  description: string;
  videoUrl: string | null;

  brand: string;
  model: string;
  year: number;
  currentPrice: number;
  bodyType: string;
  variant: string | null;

  rcNumber: string;
  chassisNumber: string;
  engineNumber: string;

  fuelType: string;
  color: string;
  manufacturingDate: string;
  registeredAt: string;

  latitude: number;
  longitude: number;

  vehicleLocationInfo: VehicleLocationInfo;

  surpassRawData: string;

  seoInfo: SeoInfo;

  images: string[];
}
