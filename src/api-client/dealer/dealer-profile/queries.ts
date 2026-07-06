import { GET } from "@/api-client/requestHelpers";
import { DEALER_ROUTES } from "./routes";
import { ApiResponse } from "@/api-client/types";
import { DealerProfile } from "./types";

export const dealerProfileQuery = (builder: any) => ({
  GetDealerProfile: GET<ApiResponse<DealerProfile>, { userId: string }>(
    builder,
    DEALER_ROUTES.GET_DEALER_PROFILE,
    {
      providesTags: ["dealer profile"],
    }
  ),
});
