export type VerificationPayload = {
  displayName: string;
  companyName: string;
  phone: string;
  email: string;
  gstNumber: string;
  panNumber: string;
  categoryIds: (string | number)[];
};
export type DealerAddress = {
  id: string;
  dealerId: string;

  addressLine: string;
  landmark?: string;

  cityId: number;
  districtId: number;
  stateId: number;
  pincode: number;

  latitude: number;
  longitude: number;

  isPrimary: boolean;
  isActive: boolean;
  isDeleted: boolean;
};
export type DealerProfile = {
  dealerId: string;
  userId: string;

  displayName: string;
  companyName: string;
  phone: string;
  email: string;

  isPhoneVerified: boolean;
  isEmailVerified: boolean;
  emailVerifiedAt: string | null;

  status: number;

  maskedGstNumber: string | null;
  maskedPanNumber: string | null;

  isPremium: boolean;
  isActive: boolean;
  isDeleted: boolean;
};
