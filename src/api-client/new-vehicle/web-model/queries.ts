// api-client/new-vehicle/models/queries.ts

import { GET } from "@/api-client/requestHelpers";
import { WEB_MODEL_ROUTES } from "./routes";
import type {
  SimilarModelList,
  VehicleFilterParams,
  VehicleModel,
  VehicleModelOverview,
  VehicleModelSearch,
} from "./types";
import { ApiResponse } from "@/api-client/types";

export const webModelQuery = (builder: any) => ({
  webModelDetailBySlug: GET<ApiResponse<VehicleModel>, { slug: string }>(
    builder,
    WEB_MODEL_ROUTES.DETAILS_BY_SLUG,
    {
      providesTags: ["Web Models"],
    }
  ),
  webModelSimilerBySlug: GET<ApiResponse<SimilarModelList[]>, { slug: string }>(
    builder,
    WEB_MODEL_ROUTES.SIMILER_BY_SLUG,
    {
      providesTags: ["Web Models"],
    }
  ),
  modelOverviewBySlug: GET<ApiResponse<VehicleModelOverview>, { slug: string }>(
    builder,
    WEB_MODEL_ROUTES.MODEL_OVERVIEW_BY_SLUG,
    {
      providesTags: ["Web Models"],
    }
  ),
  webModelSearch: GET<
    ApiResponse<VehicleModelSearch[]>,
    {
      pageno: number;
      pagesize: number;
      searchText: string;
      isElectric: boolean;
    }
  >(builder, WEB_MODEL_ROUTES.WEBMODEL_SEARCH, {
    providesTags: ["Web Models"],
  }),
  webModelFilter: GET<ApiResponse<VehicleModelSearch[]>, VehicleFilterParams>(
    builder,
    WEB_MODEL_ROUTES.WEBMODEL_FILTER,
    {
      providesTags: ["Web Models"],
    }
  ),
});
