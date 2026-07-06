import { usedVehicleApiV2 } from "../rootApi";
export const lookupsApi = {
  categories: usedVehicleApiV2.useGetCategoriesQuery,
  categoryAuth: usedVehicleApiV2.useGetCategoryAuthQuery,
  brands: usedVehicleApiV2.useGetBrandsQuery,
  models: usedVehicleApiV2.useGetModelsQuery,
  fuelTypes: usedVehicleApiV2.useGetFuelTypesQuery,
};
