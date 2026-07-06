import { JSX } from "react";

export interface imagesProps {
  images: { url: string; altText?: string; mediaKey: string }[];
  isLoading?: boolean;
}

export interface SectionData {
  title: string;
  description: string;
  image: string;
  buttons: { text: string; link: string; type?: "primary" | "outline" }[];
  reverse?: boolean;
}

export interface FeeItem {
  category: string;
  example: string;
  fee: string;
}

export interface RTO {
  code: string;
  city: string;
  address: string;
  phone: string;
  email: string;
  image: string;
}

export type RTOData = Record<string, RTO[]>;

export interface RTOFiltersProps {
  state: string;
  code: string;
  setState: (val: string) => void;
  setCode: (val: string) => void;
  selectedRTOs: RTO[];
  rtoData: RTOData;
  onSearch: () => void;
}

export type TipsSectionProps = {
  tips: string[];
  isLoading?: boolean;
  images: imagesProps["images"];
};
export type InfoSectionProps = {
  items: string[];
  images: imagesProps["images"];
  isLoading?: boolean;
};

export type CardData = {
  title: string;
  items: { icon?: string; text: string }[];
};

export type InfoSectionWithImageProps = {
  cards: CardData[];
  images: imagesProps["images"];
  isLoading?: boolean;
};

export interface PermitType {
  title: string;
  description: string;
  icon: JSX.Element;
  typeColor: string;
  typeBadge: string;
}

export type Reason = {
  title: string;
  description: string;
};

export type ProcessInfoSectionProps = {
  title: string;
  items: Reason[];
  imagePosition?: "left" | "right";
  images: imagesProps["images"];
  isLoading?: boolean;
};

export type FeeStructure = {
  label: string;
  description: string;
};

export type FeeStructureProps = {
  title: string;
  items: FeeStructure[];
  note?: string;
  images: imagesProps["images"];
  isLoading?: boolean;
};

export interface HPInfoProps {
  title: string;
  introPoints: string[];
  whenRequiredPoints: string[];
  whenRequiredHeading?: string;
  images: imagesProps["images"];
}

export interface StepItem {
  title: string;
  description: string;
}

export interface InfoCard {
  title: string;
  items: { icon: string; text: string }[];
}

export interface TimelineSection {
  heading: string;
  subHeading?: string;
  items: { label: string; value?: string }[];
}

export interface DocsProps {
  title: string;
  subHeading?: string;
  description: string;
  sections: TimelineSection[];
  image1: string;
  image2?: string;
  image3?: string;
}
