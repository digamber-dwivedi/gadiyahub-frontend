import { UsedVehicleMediaResponse } from "@/redux/services/used_vehicle/types";

export interface MediaUploadEditorProps {
  images: (string | File)[];
  setImages: React.Dispatch<React.SetStateAction<(string | File)[]>>;
  mainImageIndex: number;
  setMainImageIndex: (index: number) => void;
  video: File | string | null;
  setVideo: React.Dispatch<React.SetStateAction<File | string | null>>;
  existingCount?: number;
}

export type PostedVehicleProps = {
  vehicle: any;
  onDelete: (id: string) => void;
  onToggleSold: (id: string, status: boolean) => void;
};

export interface VehicleMediaProps {
  form: any;
  setForm: React.Dispatch<React.SetStateAction<any>>;
  mainImageIndex: number;
  setMainImageIndex: (i: number) => void;
  images: UsedVehicleMediaResponse[];
  onBack: () => void;
  onSave: () => void;
  onDeleteImage: (id: string, imageUrl: string) => void;
  isSaving: boolean;
  existingCount?: number;
  videoUrl?: string;
  handleVideo: (videoUrl: string) => void;
}

export type FormState = {
  price: number;
  odometer: number;
  description: string;
  images: (string | File)[];
  video: File | string | null;
};

export interface VehicleDetailsProps {
  form: any;
  setForm: React.Dispatch<React.SetStateAction<any>>;
  isSold: boolean;
  onSave: () => void;
  onNext: () => void;
  onSoldToggle: () => void;
  isSaving: boolean;
}

export type UploadProgressMap = Record<string, number>;

export type FormShape = {
  images: (string | File)[];
  video?: string | File | null;
  [k: string]: any;
};
