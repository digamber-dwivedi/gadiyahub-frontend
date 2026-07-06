// api-client/new-vehicle/models/queries.ts

import { GET } from "@/api-client/requestHelpers";
import { MODEL_ROUTES } from "./routes";
import type { VehicleImages, VehicleModel, VehicleModelFeature } from "./types";
import { ApiResponse } from "@/api-client/types";

export const modelQuery = (builder: any) => ({
  ModelDetailsBySlug: GET<VehicleModel, { slug: string }>(
    builder,
    MODEL_ROUTES.DETAILS_BY_SLUG,
    {
      providesTags: ["Models"],
    }
  ),

  ModelFeature: GET<ApiResponse<VehicleModelFeature[]>, { slug: string }>(
    builder,
    MODEL_ROUTES.FEATURE,
    {
      providesTags: ["Models"],
    }
  ),
  ModelImages: GET<ApiResponse<VehicleImages>, { slug: string }>(
    builder,
    MODEL_ROUTES.ALL_IMAGES_BY_SLUG,
    {
      providesTags: ["Models"],
    }
  ),
    ModelImages_v2: GET<ApiResponse<VehicleImages>, { slug: string }>(
    builder,
    MODEL_ROUTES.ALL_IMAGES_BY_SLUG_v2,
    {
      providesTags: ["Models"],
    }
  ),
});
