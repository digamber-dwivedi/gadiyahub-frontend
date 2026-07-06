export type AuthUser = {
  id: string;
  email: string;
  name: string;
  role: string;
};

export type userData = {
  firstName: string;
  lastName: string;
  dob: string;
  gender: string;
};

export enum VerificationType {
  Email = 1,
  SMS = 2,
}

export enum OtpType {
  EmailVerification = 1,
  PhoneVerification = 2,
  MobileUpdate = 3,
  TwoFactorAuth = 4,
  PasswordReset = 5,
  AccountRecovery = 6,
}

export interface AddressProps {
  isEditing: boolean;
  userId: string;
}
export interface AddressItem {
  id: number;
  street: string;
  pincode: string;
  type: "Home" | "Office" | "Other";
  state?: string;
  district?: string;
  city?: string;
}
