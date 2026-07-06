import { createApi } from "@reduxjs/toolkit/query/react";
import { API_ENDPOINTS } from "@/shared/constants/api/newVehicle";
import {
  ApiResponse,
  Category,
  Brand,
  Model,
  BrandByCategoriesParams,
  WebModelsParams,
  ModelByBrand_CategoriesParams,
  SubcategoryByCategory,
  SubcategoryBy_CategoryParams,
  WebModelFilterItem,
  WebModelFilterParams,
  BrandParams,
  CompareModelParams,
  CompareModelItem,
  WebModelDetailParams,
  BrandItem,
  ModelByBrandParams,
  enumLookupItem,
  OnRoadPriceParams,
  onRoadPriceItem,
  dealerPointFilterItem,
  dealerPointFilterParams,
  modelTractorHpParams,
  modelTractorHpItem,
  CompareModelsParams,
  CompareModelsItem,
  wishListItem,
  safetyRatingParams,
} from "./types";
import { createBaseQuery } from "../baseQuery";

export const newVehicleApi = createApi({
  reducerPath: "new_vehicle",
  baseQuery: createBaseQuery(API_ENDPOINTS.PANEL_BASE_URL),
  tagTypes: ["Category", "Brand", "Model"],
  endpoints: (builder) => ({
    // ------------ category endpoints -------------- //
    new_categories: builder.query<ApiResponse<Category[]>, void>({
      query: () => API_ENDPOINTS.CATEGORY_NEW,
    }),
    new_category_order: builder.query<ApiResponse<Category[]>, void>({
      query: () => API_ENDPOINTS.CATEGORY_NEW_ORDER,
    }),
    used_categories: builder.query<ApiResponse<Category[]>, void>({
      query: () => API_ENDPOINTS.CATEGORY_USED,
    }),
    electric_categories: builder.query<ApiResponse<Category[]>, void>({
      query: () => API_ENDPOINTS.CATEGORY_ELECTRIC,
    }),
    electric_category_order: builder.query<ApiResponse<Category[]>, void>({
      query: () => API_ENDPOINTS.CATEGORY_ELECTRIC_ORDER,
    }),

    // ------------ brand endpoints -------------- //
    brand_by_categories: builder.query<
      ApiResponse<Brand[]>,
      BrandByCategoriesParams
    >({
      query: ({ categoryIds }) => ({
        url: API_ENDPOINTS.BRAND_BY_CATEGORIES,
        params: { categoryIds },
      }),
    }),

    brand_by_category_order: builder.query<ApiResponse<Brand[]>, BrandParams>({
      query: (params) => ({
        url: API_ENDPOINTS.BRAND_BY_CATEGORY_ORDER,
        params,
      }),
    }),

    brand_order: builder.query<ApiResponse<Brand[]>, BrandParams>({
      query: (params) => ({
        url: API_ENDPOINTS.BRAND_ORDER,
        params,
      }),
    }),

    brand_by_subcategory: builder.query<
      ApiResponse<BrandItem[]>,
      WebModelDetailParams
    >({
      query: (params) => {
        return {
          url: API_ENDPOINTS.BRAND_BY_SUBCATEGORY(params.id),
        };
      },
    }),

    // ------------ model endpoints -------------- //
    model_by_brand_category: builder.query<
      ApiResponse<Model[]>,
      ModelByBrand_CategoriesParams
    >({
      query: ({ brandId, categoryIds }) => ({
        url: API_ENDPOINTS.MODEL_BY_BRAND_CATEGORY,
        params: { brandId, categoryIds },
      }),
    }),
    model_by_brand: builder.query<ApiResponse<BrandItem[]>, ModelByBrandParams>(
      {
        query: ({ id, categoryId, subCategoryId }) => {
          let url = API_ENDPOINTS.MODEL_BY_BRAND(id);
          const query: string[] = [];

          if (categoryId) query.push(`categoryId=${categoryId}`);
          if (subCategoryId) query.push(`subCategoryId=${subCategoryId}`);

          if (query.length) url += `?${query.join("&")}`;

          return { url };
        },
      }
    ),

    web_models: builder.query<ApiResponse<Model[]>, WebModelsParams>({
      query: (params) => {
        return {
          url: API_ENDPOINTS.MODEL_WEB,
          params,
        };
      },
    }),

    model_tractor_hp: builder.query<
      ApiResponse<modelTractorHpItem[]>,
      modelTractorHpParams
    >({
      query: (params) => {
        return {
          url: API_ENDPOINTS.MODEL_TRACTOR_HP,
          params,
        };
      },
    }),

    // ------------ web model endpoints -------------- //

    web_model_filter: builder.query<
      ApiResponse<WebModelFilterItem[]>,
      WebModelFilterParams
    >({
      query: (params) => {
        return {
          url: API_ENDPOINTS.WEB_MODEL_FILTER,
          params,
        };
      },
    }),

    web_model_safety_rating: builder.query<
      ApiResponse<WebModelFilterItem[]>,
      safetyRatingParams
    >({
      query: (params) => {
        return {
          url: API_ENDPOINTS.WEB_MODEL_SAFETY_RATING(
            params.safetyRating,
            params?.PageNo,
            params.PageSize
          ),
        };
      },
    }),
    // ----------------subCategory------------------//

    subcategory_by_category: builder.query<
      ApiResponse<SubcategoryByCategory[]>,
      { id: number; params?: SubcategoryBy_CategoryParams }
    >({
      query: ({ id, params }) => {
        return {
          url: API_ENDPOINTS.SUBCATEGORY_BY_CATEGORY(id),
          params,
        };
      },
    }),

    subcategory_by_category_order: builder.query<
      ApiResponse<SubcategoryByCategory[]>,
      { id: number; params?: SubcategoryBy_CategoryParams }
    >({
      query: ({ id, params }) => {
        return {
          url: API_ENDPOINTS.SUBCATEGORY_BY_CATEGORY_ORDER(id),
          params,
        };
      },
    }),

    // -------------compare-model ----------------//

    compare_model_by_category: builder.query<
      ApiResponse<CompareModelItem[]>,
      { params?: CompareModelParams }
    >({
      query: ({ params }) => {
        return {
          url: API_ENDPOINTS.COMPARE_MODEL_BY_CATEGORY,
          params,
        };
      },
    }),
    compare_model_by_modelIds: builder.query<
      ApiResponse<CompareModelsItem>,
      CompareModelsParams
    >({
      query: ({ modelIds }) => ({
        url: API_ENDPOINTS.COMPARE_MODEL_BY_MODELIDS,
        params: modelIds.map((id) => ["modelIds", id]), // multiple same-named params
      }),
    }),

    // ------------vehicleVariant-----------------//

    get_on_road_price: builder.query<
      ApiResponse<onRoadPriceItem>,
      OnRoadPriceParams
    >({
      query: (params) => {
        return {
          url: API_ENDPOINTS.GET_ON_ROAD_PRICE(params.id, params.stateid),
        };
      },
    }),


    vehicle_variant_spefication: builder.query<
      ApiResponse<onRoadPriceItem>,
      { modelId: number }
    >({
      query: (params) => {
        return {
          url: API_ENDPOINTS.VEHICLE_VARIANT_SPEFICATION(params.modelId),
        };
      },
    }),

    // -------------enum-lookup---------------//

    fuel_type_list: builder.query<enumLookupItem[], void>({
      query: () => API_ENDPOINTS.FUEL_TYPE_LIST,
    }),

    transmission_list: builder.query<enumLookupItem[], void>({
      query: () => API_ENDPOINTS.TRANSMISSION_LIST,
    }),

    // --------------dealer-point--------------//

    dealer_point_web_filter: builder.query<
      ApiResponse<dealerPointFilterItem[]>,
      dealerPointFilterParams
    >({
      query: (params) => {
        return {
          url: API_ENDPOINTS.DEALER_POINT_FILTER,
          params,
        };
      },
    }),

    // -------------wish-list-----------------//

    wish_list: builder.query<ApiResponse<wishListItem[]>, void>({
      query: () => {
        return {
          url: API_ENDPOINTS.WISH_LIST,
        };
      },
    }),

    wish_list_model: builder.mutation<ApiResponse<any>, { modelId: number }>({
      query: (params) => {
        return {
          url: API_ENDPOINTS.WISH_LIST_MODEL(params.modelId),
          method: "POST",
        };
      },
    }),

    delete_wish_list_model: builder.mutation<
      ApiResponse<any>,
      { modelId: number }
    >({
      query: (params) => {
        return {
          url: API_ENDPOINTS.DELETE_WISH_LIST_MODEL(params.modelId),
          method: "DELETE",
        };
      },
    }),

    wish_list_variant: builder.mutation<
      ApiResponse<any>,
      { variantId: number }
    >({
      query: (params) => {
        return {
          url: API_ENDPOINTS.WISH_LIST_VARIANT(params.variantId),
          method: "POST",
        };
      },
    }),

    delete_wish_list_variant: builder.mutation<
      ApiResponse<any>,
      { variantId: number }
    >({
      query: (params) => {
        return {
          url: API_ENDPOINTS.DELETE_WISH_LIST_VARIANT(params.variantId),
          method: "DELETE",
        };
      },
    }),
  }),
});

// ------------ hooks export -------------- //
export const {
  useNew_categoriesQuery: useNewCategories,
  useUsed_categoriesQuery: useUsedCategories,
  useElectric_categoriesQuery: useElectricCategories,
 
  useBrand_orderQuery: useBrandOrder,
  useBrand_by_categoriesQuery: useBrandByCategories,
  useBrand_by_subcategoryQuery: useBrandBySubcategory,
  useModel_by_brandQuery: useModelByBrand,
  useModel_by_brand_categoryQuery: useModelByBrandCategory,
  useCompare_model_by_categoryQuery: useCompareModelByCategory,
  useWeb_modelsQuery: useWebModels,
  useWeb_model_filterQuery: useWebModelFilter,
  useLazyWeb_model_filterQuery: useLazyWebModelFilter,
  useSubcategory_by_categoryQuery: useSubcategoryByCategory,
  useSubcategory_by_category_orderQuery: useSubcategoryByCategoryOrder,
  useFuel_type_listQuery: useFuelTypeList,
  useTransmission_listQuery: useTransmissionList,
  useLazyGet_on_road_priceQuery: useLazyGetOnRoadPrice,
  useLazyDealer_point_web_filterQuery: useLazyDealerPointWebFilter,
 
  useModel_tractor_hpQuery: useModelTractorHp,
  useNew_category_orderQuery: useNewCategoryOrder,
  useElectric_category_orderQuery: useElectricCategoryOrder,

  // --------------useLazyQuery export---------------- //
  useLazyBrand_by_categoriesQuery: useLazyBrandByCategories,
  useBrand_by_category_orderQuery: useBrandByCategoryOrder,
  useLazyModel_by_brand_categoryQuery: useLazyModelByBrandCategory,

  useLazyCompare_model_by_modelIdsQuery: useLazyCompareModelByModelIds,

  useWish_listQuery: useWishList,
  useWish_list_modelMutation: useWishListModel,
  useDelete_wish_list_modelMutation: useDeleteWishListModel,
  useWish_list_variantMutation: useWishListVariantMutation,
  useDelete_wish_list_variantMutation: useDeleteWishListVariant,
  useWeb_model_safety_ratingQuery: useWebModelSafetyRating,
  useLazyVehicle_variant_speficationQuery: useLazyVehicleVariantSpefication,
} = newVehicleApi; 