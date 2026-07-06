import { RefObject } from "react";

export interface CategoryTabsProps {
  categories: { id: number; name: string }[];
  activeCategory: string;

  tabRefs: RefObject<(HTMLButtonElement | null)[]>;
}

export interface BrandListProps {
  brands: { id: number; name: string; logoPath?: string }[];
  activeCategory: string;
  isLoading: boolean;
  scrollRef?: React.RefObject<HTMLDivElement | null>;
}

export interface PopularVehicleProps {
  categoryId: number;
}
