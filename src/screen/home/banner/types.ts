import { Category } from "@/api-client/used-vehicle/lookups/types";
import { MediaItem } from "@/redux/services/content/types";

export type BannerProps = {
  desktopImages: MediaItem[];
  mobileImages: MediaItem[];
  vehicleTypeImages: MediaItem[];
  imageLoading?: boolean;
  categories?: Category[];
};

export type FormFieldProps = {
  activeTab: string;
  onSelectionChange?: (selected: {
    categoryName?: string;
    brandName?: string;
  }) => void;
};

export type FormValues = {
  newCategory: string;
  newBrand: string;
  newModel: string;
  usedCategory: string;
  usedBrand: string;
  usedModel: string;
  electricCategory: string;
  electricBrand: string;
  electricModel: string;
};

export type DesktopBannerProps = {
  desktopImages: MediaItem[];
  vehicleTypeImages: MediaItem[];
  onUsedClick?: () => void;
  imageLoading?: boolean;
};

export type MobileImagesProps = {
  mobileImages: MediaItem[];
  imageLoading?: boolean;
};
