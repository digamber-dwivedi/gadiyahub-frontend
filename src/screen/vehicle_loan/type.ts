import { IconType } from "react-icons";

export interface FAQItem {
  question: string;
  answer: string;
}

export interface FaqSectionProps {
  faqs: FAQItem[];
}

export type InfoCardType = {
  icon: IconType;
  title: string;
  type: "list" | "ul";
  description?: string[];
  list?: string[];
};

export type ResponsibilityCardType = {
  title: string;
  badge: string;
  description: string;
};

export type CardType = InfoCardType | ResponsibilityCardType;

export type SliderProps = {
  items: { name: string; logo?: string }[];
  reverse?: boolean;
  slidesPerView?: number | "auto";
  cardType: "bank" | "company";
  isLoading?: boolean;
};

export interface bankProps {
  images: { url: string; altText?: string; mediaKey: string }[];
  isLoading?: boolean;
}
