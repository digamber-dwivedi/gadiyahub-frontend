import { GET } from "@/api-client/requestHelpers";
import { USER_ROUTES } from "./routes";
import { UserAddress, UserData } from "./types";
import { ApiResponse } from "@/api-client/types";

export const userQuery = (builder: any) => ({
  GetUserById: GET<ApiResponse<UserData>, { userId: string }>(
    builder,
    USER_ROUTES.GET_USER_BY_ID,
    {
      providesTags: ["user detail"],
    }
  ),
  GetUserAddress: GET<ApiResponse<UserAddress[]>, { userId: string }>(
    builder,
    USER_ROUTES.GET_USER_ADDRESS,
    {
      providesTags: ["user address"],
    }
  ),
});
