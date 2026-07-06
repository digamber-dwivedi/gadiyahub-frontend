export type ApiResponse<T> = {
  message: string[];
  succeeded: boolean;
  data: T;
  exception: any;
  code: number;
};

export type locationItem = {
  id: number;
  name: string;
  code?: string;
  isActive: boolean;
  image_Path?: string;
  isDeleted?: boolean;
  latitude?: number;
  longitude?: number;
  pinCode?: number;
  stateId?: number;
};

export type districtParams = {
  stateId: number;
};

export type cityParams = {
  districtId: number;
};

export type registerMobileParams = {
  Identifier: string;
  VerificationType: number;
  OtpType: number;
};

export type changePasswordParams = {
  oldPassword: string;
  newPassword: string;
};
export type forgetPasswordParams = {
  email: string;
  redirectUrl: string;
};
export type resetPasswordParams = {
  token: string;
  newPassword: string;
};

export type UserDetailItem = {
  id: number;
  firstName: string;
  lastName: string;
  dob: string;
  gender: number;
  profilePic: string | null;
  userId: string;
  createdDate: string;
  isActive: boolean;
};

export type userEditDetailItem = {
  message: string;
};

export type userEditDetailParams = {
  id: number;
  roleId: string;
  firstName: string;
  lastName: string;
  dob: string;
  gender: number;
  userId: string;
  updatedBy: string;
  updatedDate: string;
};

export type getRoleItem = {
  id: string;
  name: string;
  isActive: boolean;
  isDeleted: boolean;
};
export type userEditProfilePicParams = {
  id: number;
  ProfilePic: File;
};

export type registerParams = {
  UserId?: string;
  FirstName: string;
  LastName: string;
  Email?: string;
  MobileNumber: string;
  Password: string;
  UserRoleId: string;
};

export type userAddressParams = {
  addressLine1: string;
  addressLine2: string;
  pincode: number;
  // addressType: number;
  latitude: number;
  longitude: number;
  locationDetailId: number;
};

export type userAddressitem = {
  id: number;
  addressLine1: string;
  addressLine2: string;
  pincode: number;
  addressType: number;
  latitude: number;
  longitude: number;
  locationDetailId: number;
  createdDate: number;
  isActive: boolean;
  locationDetail: string;
};

export type userEditAddressParams = {
  id: number;
  addressLine1: string;
  addressLine2: string;
  pincode: number;
  // addressType: number;
  latitude: number;
  longitude: number;
  locationDetailId: number;
};

export type verifyOtpParams = {
  otp: string;
  otpType: number;
  userId?: string;
  identifier: string;
  verificationType: number;
};

export type updateRoleParams = {
  userId: string;
  roleId: string;
};

export type rtaFilterParams = {
  cityName?: string;
  rtoCode?: string;
  pageNumber: number;
  pageSize: number;
};

export type rtaFilterItem = {};
