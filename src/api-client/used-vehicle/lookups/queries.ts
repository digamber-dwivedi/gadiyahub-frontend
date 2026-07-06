import { GET } from "@/api-client/requestHelpers";
import { LOOKUPS_ROUTES } from "./routes";
import { ApiResponse } from "@/api-client/types";
import { IdName, Category } from "./types";

export const lookupsQuery = (builder: any) => ({
  GetCategories: GET<ApiResponse<IdName[]>>(
    builder,
    LOOKUPS_ROUTES.GET_CATEGORIES,
    {
      providesTags: ["Categories"],
    },
  ),
  GetCategoryAuth: GET<ApiResponse<Category[]>>(
    builder,
    LOOKUPS_ROUTES.GET_CATEGORY_AUTH,
    {
      providesTags: ["CategoriesAuth"],
    },
  ),
  GetBrands: GET<ApiResponse<IdName[]>>(builder, LOOKUPS_ROUTES.GET_BRANDS, {
    providesTags: ["Brands"],
  }),
  GetModels: GET<ApiResponse<IdName[]>>(builder, LOOKUPS_ROUTES.GET_MODELS, {
    providesTags: ["Models"],
  }),
  GetFuelTypes: GET<IdName[]>(builder, LOOKUPS_ROUTES.GET_FUEL_TYPES, {
    providesTags: ["FuelTypes"],
  }),
});
