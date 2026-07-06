export const API_ENDPOINTS = {
  // ACCOUNT_BASE_URL: "https://localhost:5001/api/account",
  ACCOUNT_BASE_URL: "api/account",

  // location
  STATE: "location-detail/getstates",
  DISTRICT: (stateId: number) => `location-detail/district/by/${stateId}`,
  CITY: (districtId: number) => `location-detail/city/by/${districtId}`,

  // user
  REGISTER_WITH_MOBILE: "user/send-otp",
  FORGET_PASSWORD: "user/forget-password",
  RESET_PASSWORD: "user/reset-password",
  CHANGE_PASSWORD: "user/change-password",
  USER_DETAIL: (userid: string) => `user/by/${userid}`,
  USER_DELETE: (userid: string) => `user/${userid}`,
  REGISTER: "user/register",
  VERIFY_OTP: "user/verify-otp",
  UPDATE_ROLE: "user/role-user",

  // user-detail
  GET_USER_DETAIL: "user-detail",
  UPDATE_USER_DETAIL: (userId: string) => `user-detail/${userId}`,
  UPDATE_USER_PROFILE_PIC: "user-detail/update/profilepic",
  GET_USER_DETAIL_INFO: (userid: string) => `user-detail/${userid}`,

  // user-role
  GET_USER_ROLE: (RoleType: number) => `user-role/get?RoleType=${RoleType}`,

  // enum-lookup
  GENDER_TYPE: "enum-lookup/gender-type",

  // userAddress
  USER_ADDRESS: "user-address",
  GET_USER_ADDRESS: (userId: string) => `user-address/by/${userId}`,
  USER_ADDRESS_DELETE: (id: number) => `user-address/${id}`,
  GET_USER_ADDRESS_EDIT: (id: number) => `user-address/${id}`,
  UPDATE_USER_ADDRESS: (id: number) => `user-address/${id}`,

  // auth
  LOGIN_GOOGLE: "auth/google-login",

  // RtaOffice
  RTA_OFFICE_FILTER: "rta-office/filter",
};
