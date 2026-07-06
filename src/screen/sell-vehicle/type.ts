import { VehicleFormData } from "@/types/vehicle";
import { JSX } from "react";

export type UsedProps = {
  onNext: () => void;
  onBack?: () => void;
  isLoading?: boolean;
  formData: VehicleFormData;
  setFormData: React.Dispatch<React.SetStateAction<VehicleFormData>>;
};

export type VehicleDetailProps = {
  data: VehicleFormData;
  onBack: () => void;
  onClose: () => void;
};

export interface ImageGridProps {
  images: string[];
  previewUrls: string[];
  onDelete: (index: number) => void;
  onImageClick?: (index: number) => void;
}

export type VehicleFieldDef = {
  label: string;
  icon: JSX.Element;
  key: keyof VehicleFormData;
  type: "text" | "number" | "date";
};

export type RcFormProps = {
  rc: string;
  setRc: (rc: string) => void;
  error: string;
  setError: (error: string) => void;
};

export type UploadStatus = "idle" | "uploading" | "done" | "error" | "canceled";

export interface MediaUploadProps<T extends Record<string, any>> {
  formData?: T;
  setFormData?: React.Dispatch<React.SetStateAction<T>>;
  fieldName?: keyof T | string;
  onNext: () => void;
  onBack?: () => void;
  nextLabel?: string;
  backLabel?: string;
}

export type FileType = 1 | 2;

export type MediaProps<T = any> = {
  formData?: T;
  setFormData?: (updater: (prev: T) => T) => void;
  fieldName?: string;
  onNext?: () => void;
  onBack?: () => void;
  nextLabel?: string;
  backLabel?: string;
  maxImages?: number;
};

export type FileMeta = {
  id: string;
  file: File;
  previewUrl?: string;
  progress: number;
  status: "idle" | "uploading" | "done" | "error";
  uploadedUrl?: string;
  error?: string;
  fileType: FileType;
};

export type SizeStat = {
  name: string;
  origBytes: number;
  compBytes: number;
  reductionPct: number;
};
