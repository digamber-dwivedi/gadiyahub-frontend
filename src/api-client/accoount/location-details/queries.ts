import { GET } from "@/api-client/requestHelpers";
import { LOCATION_DETAILS_ROUTES } from "./routes";
import { LocationDetail } from "./types";
import { ApiResponse } from "@/api-client/types";

export const locationDetailQuery = (builder: any) => ({
  GetStates: GET<ApiResponse<LocationDetail[]>>(
    builder,
    LOCATION_DETAILS_ROUTES.GET_STATES,
    {
      providesTags: ["location details"],
    }
  ),
  GetDistricts: GET<ApiResponse<LocationDetail[]>, { stateId: number }>(
    builder,
    LOCATION_DETAILS_ROUTES.GET_DISTRICTS,
    {
      providesTags: ["location details"],
    }
  ),
  GetCities: GET<ApiResponse<LocationDetail[]>, { districtId: number }>(
    builder,
    LOCATION_DETAILS_ROUTES.GET_SUB_DISTRICTS,
    {
      providesTags: ["location details"],
    }
  ),
});
