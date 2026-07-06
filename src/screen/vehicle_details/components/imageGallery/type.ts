export type ImageItem =
  | string
  | { imagePath: string; color?: string; colorCode?: string; alt?: string; };
export type ColorBadgeProps = {
  colorCode: string;
};
export type ImageGalleryProps = {
  title: string;
  images: ImageItem[];
  aspectRatio?: string;
  isMainHeading?: boolean;
  showLabel?: boolean;
  showColorBadge?: boolean;
  labelKey?: "color";
  sizes?: string;
};
