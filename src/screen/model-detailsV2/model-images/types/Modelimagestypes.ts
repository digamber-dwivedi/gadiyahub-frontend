export interface GalleryItem {
  id: number;
  title: string;
  image: string;
  span?: "large" | "normal";
}
export interface VehicleFeature {
  id: number;
  title: string;
  description: string;
  image: string;
}
export interface VehicleGalleryImage {
  id: number;
  image: string;
  title: string;
}

export interface VehicleGalleryData {
  exterior: VehicleGalleryImage[];
  interior: VehicleGalleryImage[];
  colours: VehicleGalleryImage[];
  view360: VehicleGalleryImage[];
}