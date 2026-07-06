import { accountApiV2 } from "../rootApi";
export const locationDetailApi = {
  GetStates: accountApiV2.useGetStatesQuery,
  GetDistricts: accountApiV2.useGetDistrictsQuery,
  GetCities: accountApiV2.useGetCitiesQuery,
};
