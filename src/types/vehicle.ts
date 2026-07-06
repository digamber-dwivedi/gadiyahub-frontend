export interface Vehicle {
  slug: string;
  categoryName?: string;
  name?: string;
  imagePath?: string;
  minPrice?: number;
  maxPrice?: number;
  emi_StartFrom?: number | string;
}
export interface RecommendedVehicleCardProps {
  vehicle: Vehicle;
}

export interface ExploreVehicle {
  slug: string;
  name: string;

  imagePath: string;
  categoryName: string;
  minPrice: number;
  maxPrice: number;
  emi_StartFrom?: number;
}

export interface ExploreVehicleCardProps {
  vehicle: ExploreVehicle;
}

export interface VehiclePrice {
  slug: string;
  categoryName?: string;
  name: string;
  minPrice: number;
  maxPrice: number;
  imagePath: string;
  launchDate?: string;
  emi_StartFrom?: number;
}

export interface VehiclePriceCardProps {
  vehicle: VehiclePrice;
}

export interface usedVehiclePrice {
  id?: string;
  makerModel: string;
  amount: number;
  imageUrl: string;
  launchDate?: string;
}

export interface usedVehiclePriceCardProps {
  vehicle: usedVehiclePrice;
}

export interface VehicleGallery {
  slug: string;
  name: string;
  categoryName: string;
  imagePath: string;
}

export interface VehicleGalleryProps {
  data: VehicleGallery[];
}
// compare-variant
export interface compareVehicle {
  id: number;
  image: string;
  name: string;
  price: string;
  variants?: string[];
}
export interface Filters {
  category: string;
  brand: string;
  brandId: number | null;
  model: string;
  modelId: number | null;
  variantName: string;
  variantId: number | null;
}

// sell-vehicle

export type VehicleDetails = {
  owner: string;
  registrationNumber: string;
  vehicleName: string;
  fuel: string;
  insurance: string;
  fitness: string;
  rcStatus: string;
  chassis: string;
  manufacturing_date: string;
  cubic_capacity: string;
  owner_number: string;
  blacklist_status: string;
  body_type: string;
  challan_details: string;
  client_id: string;
  color: string;
  father_name: string;
  financed: boolean;
  financer: string;
  fit_up_to: string;
  fuel_type: string;
  insurance_company: string;
  insurance_policy_number: string;
  insurance_upto: string;
  latest_by: string;
  less_info: boolean;
  maker_description: string;
  maker_model: string;
  manufacturing_date_formatted: string;
  masked_name: boolean;
  mobile_number: string;
  national_permit_issued_by: string;
  national_permit_number: string;
  national_permit_upto: string;
  no_cylinders: string;
  noc_details: string;
  non_use_from: string;
  non_use_status: string;
  non_use_to: string;
  norms_type: string;
  owner_name: string;
  permanent_address: string;
  permit_issue_date: string;
  permit_number: string;
  permit_type: string;
  permit_valid_from: string;
  permit_valid_upto: string;
  present_address: string;
  pucc_number: string;
  pucc_upto: string;
  rc_number: string;
  rc_status: string;
  registered_at: string;
  registration_date: string;
  rto_code: string;
  seat_capacity: string;
  sleeper_capacity: string;
  standing_capacity: string;
  tax_paid_upto: string;
  tax_upto: string;
  unladen_weight: string;
  variant: string;
  vehicle_category: string;
  vehicle_category_description: string;
  vehicle_chasi_number: string;
  vehicle_engine_number: string;
  vehicle_gross_weight: string;
  wheelbase: string;
  Category: string;
};

// vehicle.ts
export type VehicleFormData = VehicleDetails & {
  rc?: string;
  OdometerReading?: number;
  state: string;
  district: string;
  city: string;
  stateId?: number;
  districtId?: number;
  cityId?: number;
  Amount: number;
  Images: File[];
  description: string;
  Latitude?: number;
  Longitude?: number;
  RtoCode?: string;
  VideoUrl?: string;
  rcError?: boolean;
  Category: string;
  CategoryId: undefined;
};

export const initialFormData: VehicleFormData = {
  state: "",
  district: "",
  city: "",
  Amount: 0,
  description: "",
  Images: [],
  VideoUrl: "",
  rc: "",
  OdometerReading: undefined,
  stateId: undefined,
  districtId: undefined,
  cityId: undefined,
  Latitude: undefined,
  Longitude: undefined,
  RtoCode: "",
  Category: "",
  // VehicleDetails
  owner: "",
  registrationNumber: "",
  vehicleName: "",
  fuel: "",
  insurance: "",
  fitness: "",
  rcStatus: "",
  chassis: "",
  manufacturing_date: "",
  cubic_capacity: "",
  owner_number: "",
  blacklist_status: "",
  body_type: "",
  challan_details: "",
  client_id: "",
  color: "",
  father_name: "",
  financed: false,
  financer: "",
  fit_up_to: "",
  fuel_type: "",
  insurance_company: "",
  insurance_policy_number: "",
  insurance_upto: "",
  latest_by: "",
  less_info: false,
  maker_description: "",
  maker_model: "",
  manufacturing_date_formatted: "",
  masked_name: false,
  mobile_number: "",
  national_permit_issued_by: "",
  national_permit_number: "",
  national_permit_upto: "",
  no_cylinders: "",
  noc_details: "",
  non_use_from: "",
  non_use_status: "",
  non_use_to: "",
  norms_type: "",
  owner_name: "",
  permanent_address: "",
  permit_issue_date: "",
  permit_number: "",
  permit_type: "",
  permit_valid_from: "",
  permit_valid_upto: "",
  present_address: "",
  pucc_number: "",
  pucc_upto: "",
  rc_number: "",
  rc_status: "",
  registered_at: "",
  registration_date: "",
  rto_code: "",
  seat_capacity: "",
  sleeper_capacity: "",
  standing_capacity: "",
  tax_paid_upto: "",
  tax_upto: "",
  unladen_weight: "",
  variant: "",
  vehicle_category: "",
  vehicle_category_description: "",
  vehicle_chasi_number: "",
  vehicle_engine_number: "",
  vehicle_gross_weight: "",
  wheelbase: "",
  rcError: false,
  CategoryId: undefined,
};
export type VariantCardProps = {
  variant: any;
  modelSlug: string;
  categoryName?: string;
};
