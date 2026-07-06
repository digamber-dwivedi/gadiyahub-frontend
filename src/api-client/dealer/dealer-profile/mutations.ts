import { POST, PUT } from "@/api-client/requestHelpers";
import { DEALER_ROUTES } from "./routes";
import type { VerificationPayload } from "./types";
import { ApiResponse } from "@/api-client/types";

export const dealerProfileMutation = (builder: any) => ({
  updateDealerProfile: PUT<ApiResponse<any>, VerificationPayload>(
    builder,
    DEALER_ROUTES.UPDATE_DEALER_PROFILE,
    {
      invalidatesTags: ["dealer profile"],
    }
  ),

  addDealerProfile: POST<ApiResponse<any>, VerificationPayload>(
    builder,
    DEALER_ROUTES.ADD_DEALER_PROFILE,
    {
      invalidatesTags: ["dealer profile"],
    }
  ),
});
