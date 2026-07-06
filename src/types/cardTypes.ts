import { boolean } from "yup";

export interface HelpCardProps {
  icon: string;
  alt: string;
  contact: string;
  description: string;
  buttonColor: string;
  backgroundImage: string;
  link: string;
  buttonText: string;
}

export type MailingList = "vehicle" | "insurance" | "finance";

export interface MailingListCardProps {
  id: MailingList;
  title: string;
  imageUrl: string;
  lastMessage: string;
  selected: boolean;
  onSelect: (id: MailingList) => void;
}

export interface PolicySection {
  title: string;
  content: string;
}

export interface PrivacyPolicyDataType {
  heading: string;
  subHeading: string;
  websiteUrl: string;
  preSectionText1: string;
  preSectionText2: string;
  finalNote: string;
  finalNoteDes: string;
  mobileSite: string;
  sections: PolicySection[];
}

export type RtaCardItem = {
  title: string;
  description: React.ReactNode;
};

export type RtaServiceCard = {
  title: string;
  subtitle: string;
  description: string;
  image: string;
  number: string;
  route: string;
  openInNewTab?: boolean;
};

export interface TermsContent {
  title: string;
  intro1: string;
  intro2: string;
  sections: {
    title: string;
    paragraphs: string[];
  }[];
  note: string;
}

export type AccordionProps = {
  openIndex: number | null;
  toggleAccordion: (index: number) => void;
};

// VehicleLoan/
export interface InfoCardProps {
  title: string;
  description: string;
  points: string[];
  icon: string;
  modalId: string;
  ordered?: boolean;
  linkText?: string;
  linkUrl?: string;
  shadowClass: string;
  borderClass: string;
  textClass: string;
}

export interface CarCardProps {
  image: string;
  title?: string;
  price?: number;
  fuel?: string;
  transmission?: string;
  year?: string;
  owner?: string;
  kms?: string;
  address?: string;
  id?: string;
  userId?: string;
  rcNumber?: string;
}

export interface UsedFilterHeaderProps {
  onFilterClick: () => void;
}

export type FeaturedVehicleProps = {
  categoryId?: number;
};

export interface ColorOption {
  color: string;
  colorCode: string;
  imagePath: string;
}

export interface ColorSelectorProps {
  vehicleName: string;
  colors: ColorOption[];
}

export interface SpecificationItem {
  attributeName: string;
  subAttributeName: string;
  value: string;
}

export interface SpecificationTabsProps {
  name?: string;
  specifications?: Record<string, SpecificationItem[]>;
}

// Type for structured specifications
export type SpecificationCategory = {
  [subAttr: string]: string;
};

export type Specifications = {
  [category: string]: SpecificationCategory;
};

export interface SpecialFeature {
  key: string;
  value?: string;
  imagePath: string | null;
}

export interface VariantSpecialFeatureProps {
  name: string;
  variantSpecialFeatures: SpecialFeature[];
  isLoading?: boolean;
}
export type ImageItem = {
  imagePath: string;
  altText?: string | null;
};
export interface VehicleImageGalleryProps {
  slug: string;
  data?: {
    exteriorImages?: ImageItem[];
    interiorImages?: ImageItem[];
    colorImages?: ColorOption[];
  };
  show360View?: boolean;
}

export interface VehicleData {
  id?: number;
  name: string;
  slug: string;
  category: string;
  description?: string;
  minimumPrice?: number;
  maximumPrice?: number;
  bodyType?: string;
  totalVariants?: number;
  isWishList?: boolean;
}

export interface VehicleCardProps {
  data?: VehicleData;
}

export interface RawFeature {
  key: string;
  value: string;
  imagePath: string | null;
}

export interface RawVariant {
  id: number;
  variantName: string;
  price: number;
  fuelType: string;
  transmission: string;
  variantFeatures: RawFeature[];
  viewCount: number;
}

export interface Feature {
  name: string;
  image: string;
}

export interface Variant {
  viewCount: number;
  id: number;
  name: string;
  price: string;
  fuelType: string;
  cc: string;
  mileage: string;
  transmission: string;
  features: Feature[];
}

export interface VariantListProps {
  vehicleName: string;
  variants: Variant[];
}
