import { GET } from "@/api-client/requestHelpers";
import { VEHICLE_ROUTES } from "./routes";
import { ApiResponse } from "@/api-client/types";
import { RcVehicleData, UserVehicle } from "./types";

export const vehicleQuery = (builder: any) => ({
  GetVehicleInfo: GET<ApiResponse<RcVehicleData>, { rcNumber: string }>(
    builder,
    VEHICLE_ROUTES.GET_VEHICLE_INFO,
    {
      providesTags: ["VehicleInfo"],
    },
  ),
  GetUserVehicles: GET<
    ApiResponse<UserVehicle[]>,
    { pageNo: number; pageSize: number }
  >(builder, VEHICLE_ROUTES.GET_USER_VEHICLES, {
    providesTags: ["UserVehicles"],
  }),
});
