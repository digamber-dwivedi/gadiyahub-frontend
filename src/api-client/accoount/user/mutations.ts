import { POST, PUT } from "@/api-client/requestHelpers";
import { USER_ROUTES } from "./routes";
import type { UserAddressPayload, UserEditDetailPayload } from "./types";
import { ApiResponse } from "@/api-client/types";

export const userMutation = (builder: any) => ({
  updateUserDetail: PUT<ApiResponse<any>, UserEditDetailPayload>(
    builder,
    USER_ROUTES.UPDATE_USER_DETAIL,
    {
      invalidatesTags: ["user detail"],
    }
  ),
  updateUserAddress: PUT<ApiResponse<any>, UserAddressPayload>(
    builder,
    USER_ROUTES.UPDATE_USER_ADDRESS,
    {
      invalidatesTags: ["user address"],
    }
  ),
  addUserAddress: POST<ApiResponse<any>, UserAddressPayload>(
    builder,
    USER_ROUTES.ADD_USER_ADDRESS,
    {
      invalidatesTags: ["user address"],
    }
  ),
});
