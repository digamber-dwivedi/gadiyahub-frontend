export type ImageType = "exterior" | "interior";

export type ImageSectionProps ={
  images: ImageItem[];
  alt?:string; // Optional alt text for accessibility
  type: "exterior" | "interior";
  sizes?:string
  onImageClick: (index: number, type: "exterior" | "interior") => void;
}

export type  ImageModelProps = {
  isOpen: boolean;
  onClose: () => void;
  images: ImageItem[];
  activeIndex: number;
}
export type ImageItem = {
  imagePath: string;
  altText?: string | null;
};

export interface VehicleImgProps {
  exteriorImages?: ImageItem[];
  interiorImages?: ImageItem[];
  name: string;
  isLoading?: boolean;
}

