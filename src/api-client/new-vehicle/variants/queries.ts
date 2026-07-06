// api-client/new-vehicle/models/queries.ts

import { GET } from "@/api-client/requestHelpers";
import { VARIANTS_ROUTES } from "./routes";
import type {
  VehicleVariantDetail,
  VariantListItem,
  VehicleVariant,
  OnRoadPrice,
} from "./types";
import { ApiResponse } from "@/api-client/types";

export const variantQuery = (builder: any) => ({
  variantListWebBySlug: GET<
    ApiResponse<VehicleVariant[]>,
    { slug: string; stateId?: number }
  >(builder, VARIANTS_ROUTES.MODEL_VARIANT_LIST_WEB, {
    providesTags: ["Variants"],
  }),
  variantDetailsBySlug: GET<
    ApiResponse<VehicleVariantDetail>,
    { slug: string; stateId?: number }
  >(builder, VARIANTS_ROUTES.VARIANT_DETAILS_BY_SLUG, {
    providesTags: ["Variants"],
  }),
  variantListByModel: GET<ApiResponse<VariantListItem[]>, { slug: string }>(
    builder,
    VARIANTS_ROUTES.VARIANT_LIST_BY_MODEL,
    {
      providesTags: ["Variants"],
    }
  ),
  variantListByModelId: GET<
    ApiResponse<VariantListItem[]>,
    { modelId: number }
  >(builder, VARIANTS_ROUTES.VARIANT_LIST_BY_MODEL_ID, {
    providesTags: ["Variants"],
  }),
  variantOnRoadPrice: GET<
    ApiResponse<OnRoadPrice>,
    { slug: string; stateId?: number }
  >(builder, VARIANTS_ROUTES.VARIANT_ON_ROAD_PRICE, {
    providesTags: ["Variants"],
  }),
});
