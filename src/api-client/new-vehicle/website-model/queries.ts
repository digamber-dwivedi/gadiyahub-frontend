import { GET } from "@/api-client/requestHelpers";
import { ApiResponse } from "@/api-client/types";
import { WEBSITE_MODEL_ROUTES } from "./routes";
import type { WebsiteModelDetail, WebsiteModelDetailParams } from "./types";

export const websiteModelQuery = (builder: any) => ({
  // NEW: Aggregate model detail API for V2 page
  // This does NOT replace existing endpoints
  websiteModelDetail: GET<
    ApiResponse<WebsiteModelDetail>,
    WebsiteModelDetailParams
  >(builder, WEBSITE_MODEL_ROUTES.MODEL_DETAIL, {
    providesTags: ["Website Models"],
  }),
});
