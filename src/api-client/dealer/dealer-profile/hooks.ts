import { dealerApi } from "../rootApi";
export const dealerProfileApi = {
  updateDealerProfile: dealerApi.useUpdateDealerProfileMutation,
  getDealerProfile: dealerApi.useGetDealerProfileQuery,
  addProfile: dealerApi.useAddDealerProfileMutation,
};
