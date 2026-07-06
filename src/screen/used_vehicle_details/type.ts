export interface SimilarVehicleProps {
  currentVehicleId: string;
  categoryId: number;
  amount: number;
  fuelType?: string;
}

export type VehicleItem = {
  id?: string | number;
  makerModel?: string | null;
  amount?: number | null;
  imageUrl?: string | null;
};

export type VehicleCategoryProps = {
  categoryName?: string;
  brandname?: string;
  currentVehicleId?: string;
};
