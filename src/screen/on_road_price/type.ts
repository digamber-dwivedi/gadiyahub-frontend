export interface VariantPriceCardProps {
  vehicle: any;
  openId: number;
  categoryName?: string;
  onToggle: (id: number) => void;
  stateId: number;
  modelSlug: string;
  onOpenModal: () => void;
}

export interface VehicleOverviewCardProps {
  modelCardData: any;
  isModelLoading: boolean;
}

export interface VariantListProps {
  variants: any[];
  hasVariants: boolean;
  categoryName?: string;
  isVariantListLoading: boolean;
  openId: number;
  toggleCard: (id: number) => void;
  modelSlug: string;
  stateId: number;
  onOpenModal: () => void;
}
