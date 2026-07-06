export type UserEditDetailPayload = {
  firstName: string;
  lastName: string;
  dob: string;
  gender: string | number;
};
export type UserAddressPayload = {
  stateId: number | string;
  districtId: number | string;
  cityId: number | string;
  addressLine1: string;
  addressLine2?: string;
  pincode: number | string;
  isPrimary: boolean;
};

export enum GenderType {
  Male = 1,
  Female = 2,
  Transgender = 3,
  NonBinary = 4,
  Genderqueer = 5,
  Agender = 6,
  Other = 7,
  PreferNotToSay = 8,
}

export enum AddressType {
  Home = 0,
  Office = 1,
  Other = 2,
}
export type Location = {
  stateId: number;
  state: string;
  districtId: number;
  district: string;
  cityId: number;
  city: string;
};
export type UserAddress = {
  id: number;
  addressLine1: string;
  addressLine2?: string;
  pincode: number;
  isPrimary: boolean;
  createdDate: string;
  location: Location;
};

export type UserDetail = {
  id: number;
  firstName: string;
  lastName: string;
  dob: string; // ISO date
  gender: GenderType;
  profilePic?: string;
  userId: string;
  createdDate: string;
  isActive: boolean;
};
export type UserData = {
  userId: string;
  email: string;
  phoneNumber: string;
  userRoleId: string;
  roleName: string;
  userDetail: UserDetail;
  userAddress: UserAddress[];
};
