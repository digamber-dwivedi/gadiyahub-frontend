import { GET } from "@/api-client/requestHelpers";
import { WEB_VEHICLE_ROUTES } from "./routes";
import { ApiResponse } from "@/api-client/types";
import { UsedVehicleList, UsedVehicleQuery, VehicleDetails } from "./types";

export const webVehicleQuery = (builder: any) => ({
  GetVehicleFilter: GET<ApiResponse<UsedVehicleList[]>, UsedVehicleQuery>(
    builder,
    WEB_VEHICLE_ROUTES.GET_VEHICLE_FILTER,
    {
      providesTags: ["UsedVehicleList"],
    },
  ),
  GetVehicleDetail: GET<ApiResponse<VehicleDetails>, { slug: string }>(
    builder,
    WEB_VEHICLE_ROUTES.GET_VEHICLE_DETAIL,
    {
      providesTags: ["UsedVehicleDetail"],
    },
  ),
});
