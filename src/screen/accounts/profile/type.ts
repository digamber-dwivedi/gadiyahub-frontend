export interface AddressItem {
  id: number;
  street: string;
  pincode: string;
  type: "Home" | "Office" | "Other";
}

export interface AddressProps {
  isEditing: boolean;
  userId: string;
}

export interface AddressCardProps {
  addr: AddressItem;
  isEditing: boolean;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

export interface updateAddressProps {
  userId: string;
  onClose: () => void;
  onCloseModel: () => void;
  initialAddress?: any;
}

export interface ProfileFormProps {
  user: any;
  data: any;
  genders: any;
  roles: any;
  isEditing: boolean;
  handleSubmit: (values: any, helpers: any) => void;
}

export type ProfileAvatarProps = {
  src?: string;
  alt?: string;
  editable?: boolean;
  onUpload?: (file: File) => Promise<void>;
  onSelect?: (preview: string) => void;
  firstName?: string;
  lastName?: string;
  email?: string;
  size?: string;
};

export type addressProps = {
  id: number | string;
  street: string;
  pincode: string;
  state: string;
  district: string;
  city: string;
};
