export type VariantListProps = {
  vehicleName: string;
  variants: Variant[];
  isLoading?: boolean;
  modelSlug: string;
  categoryName?: string;
};

export type Variant = {
  id: number;
  slug: string;
  variantName: string;
  imagePath: string | null;
  vehicleModelId: number;
  brandId: number;
  categoryId: number;
  subCategoryId: number;
  fuelType: string;
  transmission: string;
  price: number;
};
