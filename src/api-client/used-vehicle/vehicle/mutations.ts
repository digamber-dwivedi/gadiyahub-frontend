import { POST, PUT } from "@/api-client/requestHelpers";
import { VEHICLE_ROUTES } from "./routes";
import type { VehiclePostPayload } from "./types";
import { ApiResponse } from "@/api-client/types";

export const vehicleMutation = (builder: any) => ({
  createVehicle: POST<ApiResponse<any>, VehiclePostPayload>(
    builder,
    VEHICLE_ROUTES.CREATE_VEHICLE,
    {
      invalidatesTags: ["UserVehicles"],
    },
  ),
});
