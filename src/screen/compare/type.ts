export interface VehicleCardProps {
  vehicle: any;
  variantSlugs: string[];
  index: number;
  modelVariantsMap: Record<number, any[]>;
  onVariantChange: (index: number, newSlug: string) => void;
  showRemoveButton?: boolean;
  onRemove: (variantId: number) => void;
  onEdit: (index: number) => void;
  isVariantLoading?: boolean;
}
