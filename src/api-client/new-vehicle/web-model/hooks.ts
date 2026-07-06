import { newVehicleApiV2 } from "../rootApi";
export const webModelApi = {
  detailBySlug: newVehicleApiV2.useWebModelDetailBySlugQuery,
  similerBySlug: newVehicleApiV2.useWebModelSimilerBySlugQuery,
  modelOverviewBySlug: newVehicleApiV2.useModelOverviewBySlugQuery,
  search: newVehicleApiV2.useWebModelSearchQuery,
  filter: newVehicleApiV2.useWebModelFilterQuery,
};
