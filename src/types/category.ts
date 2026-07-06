export interface Category {
  id: number;
  name: string;
  description?: string | null;
  imagePath: string;
  type?: number;
  isActive?: boolean;
}

export interface CategoryCompProps {
  categories?: Category[];
  tabLoading?: boolean;
  categoryId?: number;
  subCategoryId?: number;
  excludeId?: number;
}

export interface Vehicle {
  shortDescription: any;
  id: number;
  slug: string;
  name: string;
  categoryName: string;
  imagePath: string;
  minPrice: number;
}

export interface similerProps {
  isOpen: boolean;
  onClose: () => void;
  vehicles: Vehicle[];
}
