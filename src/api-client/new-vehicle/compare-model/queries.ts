// api-client/new-vehicle/models/queries.ts

import { GET } from "@/api-client/requestHelpers";
import { COMPARE_MODEL_ROUTES } from "./routes";
import type { CompareModel, CompareVariant } from "./types";
import { ApiResponse } from "@/api-client/types";

export const compareModelQuery = (builder: any) => ({
  compareSimilarModels: GET<
    ApiResponse<CompareModel[]>,
    { slug: string; pageno: number; pagesize: number }
  >(builder, COMPARE_MODEL_ROUTES.SIMILAR_COMPARE_MODELS, {
    providesTags: ["Compare Models"],
  }),
  compareVariants: GET<
    ApiResponse<CompareVariant>,
    { variantSlugs: string[]; stateId: number }
  >(builder, COMPARE_MODEL_ROUTES.COMPARE_VARIANTS, {
    providesTags: ["Compare Models"],
  }),
});
