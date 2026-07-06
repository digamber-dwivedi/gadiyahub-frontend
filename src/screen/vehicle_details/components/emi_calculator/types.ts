// types.ts
export interface EMICalculatorProps {
  modelSlug?: string | null;

  categoryId?: number | null;
  variantSlug?: string | null;
  vehicleName?: string;
  onGetOffer?: () => void;
}

export type VariantOption = {
  id?: number;
  name?: string;
  slug: string;
  variantName?: string;
  price: number;
  fuelType?: string | null;
  transmission?: string | null;
};
