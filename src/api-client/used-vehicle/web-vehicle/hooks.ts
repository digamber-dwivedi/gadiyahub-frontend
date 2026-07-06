import { usedVehicleApiV2 } from "../rootApi";
export const webVehicleApi = {
  getVehicleFilter: usedVehicleApiV2.useGetVehicleFilterQuery,
  getVehicleDetail: usedVehicleApiV2.useGetVehicleDetailQuery,
};
