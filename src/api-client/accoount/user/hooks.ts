import { accountApiV2 } from "../rootApi";
export const userApi = {
  updateUserDetail: accountApiV2.useUpdateUserDetailMutation,
  getUserById: accountApiV2.useGetUserByIdQuery,
  updateUserAddress: accountApiV2.useUpdateUserAddressMutation,
  addUserAddress: accountApiV2.useAddUserAddressMutation,
  getUserAddress: accountApiV2.useGetUserAddressQuery,
};
