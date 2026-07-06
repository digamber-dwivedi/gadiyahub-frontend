import { createApi } from "@reduxjs/toolkit/query/react";
import { API_ENDPOINTS } from "@/shared/constants/api/account";
import {
  ApiResponse,
  changePasswordParams,
  cityParams,
  districtParams,
  forgetPasswordParams,
  getRoleItem,
  locationItem,
  registerMobileParams,
  registerParams,
  resetPasswordParams,
  rtaFilterItem,
  rtaFilterParams,
  updateRoleParams,
  userAddressitem,
  userAddressParams,
  UserDetailItem,
  userEditAddressParams,
  userEditDetailItem,
  userEditDetailParams,
  userEditProfilePicParams,
  verifyOtpParams,
} from "./types";
import { enumLookupItem } from "../new_vehicle/types";
import { createBaseQuery } from "../baseQuery";

export const accountApi = createApi({
  reducerPath: "accountApi",
  baseQuery: createBaseQuery(API_ENDPOINTS.ACCOUNT_BASE_URL),
  endpoints: (builder) => ({
    // ------------location-------------//
    getState: builder.query<ApiResponse<locationItem[]>, void>({
      query: () => API_ENDPOINTS.STATE,
    }),

    getDistrict: builder.query<ApiResponse<locationItem[]>, districtParams>({
      query: (params) => {
        return {
          url: API_ENDPOINTS.DISTRICT(params.stateId),
        };
      },
    }),

    getCity: builder.query<ApiResponse<locationItem[]>, cityParams>({
      query: (params) => {
        return {
          url: API_ENDPOINTS.CITY(params.districtId),
        };
      },
    }),

    // ---------------user------------//
    registerWithMobile: builder.query<
      ApiResponse<userEditDetailItem>,
      registerMobileParams
    >({
      query: (params) => {
        const formData = new FormData();
        formData.append("Identifier", params.Identifier);
        formData.append("VerificationType", params.VerificationType.toString());
        formData.append("OtpType", params.OtpType.toString());

        return {
          url: API_ENDPOINTS.REGISTER_WITH_MOBILE,
          method: "POST",
          body: formData,
        };
      },
    }),

    change_password: builder.query<ApiResponse<any>, changePasswordParams>({
      query: (params) => {
        return {
          url: API_ENDPOINTS.CHANGE_PASSWORD,
          method: "POST",
          body: params,
        };
      },
    }),

    forget_password: builder.query<ApiResponse<any>, forgetPasswordParams>({
      query: (params) => {
        return {
          url: API_ENDPOINTS.FORGET_PASSWORD,
          method: "POST",
          body: params,
        };
      },
    }),

    reset_password: builder.query<ApiResponse<any>, resetPasswordParams>({
      query: (params) => {
        return {
          url: API_ENDPOINTS.RESET_PASSWORD,
          method: "POST",
          body: params,
        };
      },
    }),
    delete_account: builder.mutation<ApiResponse<any>, { userId: string }>({
      query: (body) => ({
        url: API_ENDPOINTS.USER_DELETE(""), // use plain URL: "user"
        method: "DELETE",
        body,
      }),
    }),

    register: builder.query<ApiResponse<any>, registerParams>({
      query: (params) => {
        const formData = new FormData();
        formData.append("FirstName", params.FirstName);
        formData.append("LastName", params.LastName);
        if (params.Email) {
          formData.append("Email", params.Email);
        }
        formData.append("MobileNumber", params.MobileNumber);
        formData.append("Password", params.Password);
        formData.append("UserRoleId", params.UserRoleId);
        return {
          url: API_ENDPOINTS.REGISTER,
          method: "POST",
          body: formData,
        };
      },
    }),

    verify_otp: builder.query<ApiResponse<userEditDetailItem>, verifyOtpParams>(
      {
        query: (params) => {
          return {
            url: API_ENDPOINTS.VERIFY_OTP,
            method: "POST",
            body: params,
          };
        },
      },
    ),

    update_role: builder.mutation<any, updateRoleParams>({
      query: (body) => ({
        url: API_ENDPOINTS.UPDATE_ROLE,
        method: "PUT",
        body,
      }),
    }),

    // ------------user-detail-----------//

    update_user_detail: builder.mutation<
      ApiResponse<UserDetailItem>,
      { userId: string; body: Partial<userEditDetailParams> }
    >({
      query: ({ userId, body }) => ({
        url: API_ENDPOINTS.UPDATE_USER_DETAIL(userId),
        method: "PUT",
        body,
      }),
    }),

    update_user_profilePic: builder.mutation<
      ApiResponse<any>,
      userEditProfilePicParams
    >({
      query: ({ id, ProfilePic }) => {
        const formData = new FormData();
        formData.append("id", id.toString());
        formData.append("ProfilePic", ProfilePic);

        return {
          url: API_ENDPOINTS.UPDATE_USER_PROFILE_PIC,
          method: "PUT",
          body: formData,
        };
      },
    }),

    // ------------user-role------------//
    getRole: builder.query<ApiResponse<getRoleItem[]>, { RoleType: number }>({
      query: (params) => {
        return {
          url: API_ENDPOINTS.GET_USER_ROLE(params.RoleType),
        };
      },
    }),

    // ------------enum-lookup-----------//
    getGenderType: builder.query<enumLookupItem[], void>({
      query: () => API_ENDPOINTS.GENDER_TYPE,
    }),

    // -----------user-address-----------//

    user_address: builder.mutation<ApiResponse<any>, userAddressParams>({
      query: (params) => {
        return {
          url: API_ENDPOINTS.USER_ADDRESS,
          method: "POST",
          body: params,
        };
      },
    }),

    delete_user_address: builder.mutation<ApiResponse<any>, { id: number }>({
      query: ({ id }) => ({
        url: API_ENDPOINTS.USER_ADDRESS_DELETE(id),
        method: "DELETE",
      }),
    }),

    get_user_address: builder.query<
      ApiResponse<userAddressitem>,
      { userId: string }
    >({
      query: (params) => {
        return {
          url: API_ENDPOINTS.GET_USER_ADDRESS(params.userId),
        };
      },
    }),

    update_user_address: builder.mutation<
      ApiResponse<UserDetailItem>,
      userEditAddressParams
    >({
      query: (body) => ({
        url: API_ENDPOINTS.UPDATE_USER_ADDRESS(body.id),
        method: "PUT",
        body,
      }),
    }),

    get_user_address_edit: builder.query<
      ApiResponse<userAddressitem>,
      { id: number }
    >({
      query: (params) => {
        return {
          url: API_ENDPOINTS.GET_USER_ADDRESS_EDIT(params.id),
        };
      },
    }),
    // -----------rta-----------//

    rta_filter: builder.query<ApiResponse<rtaFilterItem[]>, rtaFilterParams>({
      query: (params) => {
        return {
          url: API_ENDPOINTS.RTA_OFFICE_FILTER,
          params,
        };
      },
    }),
  }),
});

export const {
  useDelete_accountMutation,
  useGetStateQuery: useGetState,
  useGetDistrictQuery: useGetDistrict,
  useGetCityQuery: useGetCity,
  useLazyChange_passwordQuery: useLazyChangePassword,
  useLazyForget_passwordQuery: useLazyForgetPassword,

  useLazyReset_passwordQuery: useLazyResetPassword,
  useUpdate_user_detailMutation: useUpdateUserDetail,
  useGetRoleQuery: useGetRole,
  useGetGenderTypeQuery: useGetGenderType,
  useUpdate_user_profilePicMutation: useUpdateUserProfilePic,
  useLazyRegisterWithMobileQuery: useLazyRegisterWithMobile,
  useLazyRegisterQuery: useLazyRegister,
  useUser_addressMutation: useUserAddress,
  useDelete_user_addressMutation: useDeleteUserAddress,
  useGet_user_addressQuery: useGetUserAddress,
  useUpdate_user_addressMutation: useUpdateUserAddress,
  useLazyVerify_otpQuery: useLazyVerifyOtp,
  useLazyGetDistrictQuery: useLazyGetDistrict,
  useLazyGetCityQuery: useLazyGetCity,
  useLazyGet_user_address_editQuery: useLazyGetUserAddress,
  useUpdate_roleMutation: useUpdateRole,
} = accountApi;
