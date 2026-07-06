import { usedVehicleApiV2 } from "../rootApi";
export const vehicleApi = {
  getVehicleInfo: usedVehicleApiV2.useGetVehicleInfoQuery,
  create: usedVehicleApiV2.useCreateVehicleMutation,
  getUserVehicles: usedVehicleApiV2.useGetUserVehiclesQuery,
};
