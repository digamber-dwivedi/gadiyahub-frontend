import { IconType } from "react-icons";

export type GalleryItem = {
  name: string;
  slug: string;
  imagePath: string;
  categoryName: string;
};

export type GalleryResponse = {
  data: GalleryItem[];
  totalRecords: number;
};

// userDetail
export interface FormValues {
  fullName: string;
  email: string;
  phone: string;
  address: string;
}

export interface OtpValues {
  otp: string;
}

export const initialValues: FormValues = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
};

export const otpInitialValues: OtpValues = {
  otp: "",
};

export interface ModalProps {
  title: string;
  isOpen: boolean;
  onClose: () => void;
  onSubmitDetails: (values: any) => Promise<boolean>; //
  onSubmitOtp: (otp: string) => void;
}

export interface FieldConfig {
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  customComponent?: (setFieldValue: any, values: any) => React.ReactNode;
}

export interface ExtendedModalProps extends ModalProps {
  detailsTitle?: string;
  detailsDescription?: string;
  otpTitle?: string;
  otpDescription?: string;
  defaultPhoneNumber?: string;
}

export type NavLink =
  | {
      label: string;
      icon: IconType;
      keys: string;
      sub?: { label: string; path: string }[];
    }
  | { label: string; icon: IconType; path: string };
