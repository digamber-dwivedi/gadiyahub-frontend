import { createApi } from "@reduxjs/toolkit/query/react";
import {
  ApiResponse,
  filterTabItem,
  filterVehicleItem,
  filterVehicleParams,
  getUsedVehicleImageParams,
  PremiumDealerRequest,
  similarVehicleItem,
  similarVehicleParams,
  updateUsedVehicleParams,
  usedVehicleImageParams,

  userVehicleParams,
  
  vehicleEditByUserItem,
 
} from "./types";
import { API_ENDPOINTS } from "@/shared/constants/api/usedVehicle";
import { createBaseQuery } from "../baseQuery";

export const usedVehicleApi = createApi({
  reducerPath: "used_vehicle",
  baseQuery: createBaseQuery(API_ENDPOINTS.USED_PANEL_BASE_URL),
  tagTypes: ["Category", "Brand", "Model"],
  endpoints: (builder) => ({
    // ------------ vehicle endpoints -------------- //
   

    similar_vehicle: builder.query<similarVehicleItem[], similarVehicleParams>({
      query: (params) => {
        return {
          url: API_ENDPOINTS.SIMILAR_VEHICLE,
          params,
        };
      },
    }),

    vehicle_filter: builder.query<
      ApiResponse<filterVehicleItem[]>,
      filterVehicleParams
    >({
      query: (params) => ({
        url: API_ENDPOINTS.VEHICLE_FILTER,
        method: "POST",
        body: params,
      }),
    }),

    permium_dealer_vehicle: builder.query<
      ApiResponse<filterVehicleItem[]>,
      PremiumDealerRequest
    >({
      query: (params) => ({
        url: API_ENDPOINTS.PREMIUM_DEALER_VEHICLE,
        method: "POST",
        body: params,
      }),
    }),

    sold_status: builder.mutation<
      ApiResponse<string>,
      { id: string; issold: boolean }
    >({
      query: ({ id, issold }) => ({
        url: API_ENDPOINTS.SOLD_STATUS(id, issold),
        method: "PUT",
      }),
    }),


    get_edit_vehicle: builder.query<
      ApiResponse<vehicleEditByUserItem>,
      { id: string }
    >({
      query: (params) => {
        return {
          url: API_ENDPOINTS.GET_EDIT_VEHICLE(params.id),
        };
      },
    }),

    delete_vehicle: builder.mutation<ApiResponse<any>, { id: string }>({
      query: ({ id }) => ({
        url: API_ENDPOINTS.USED_VEHICLE_DELETE(id),
        method: "DELETE",
      }),
    }),

    update_used_vehicle: builder.mutation<
      ApiResponse<any>,
      updateUsedVehicleParams
    >({
      query: ({ id, VideoUrl, Description, Amount, OdometerReading }) => {
        const formData = new FormData();
        if (VideoUrl) formData.append("VideoUrl", VideoUrl);
        if (Description) formData.append("Description", Description);
        if (Amount !== undefined) formData.append("Amount", Amount.toString());
        if (OdometerReading !== undefined)
          formData.append("OdometerReading", OdometerReading.toString());

        return {
          url: API_ENDPOINTS.UPDATE_USED_VEHICLE(id.toString()),
          method: "PUT",
          body: formData,
        };
      },
    }),

    recommended_used_vehicle: builder.query<
      ApiResponse<filterVehicleItem[]>,
      userVehicleParams
    >({
      query: (params) => {
        return {
          url: API_ENDPOINTS.RECOMMENDED_UESD_VEHICLE,
          params,
        };
      },
    }),

    // -------------filter tab--------------//

    filter_tab: builder.query<ApiResponse<filterTabItem>, void>({
      query: () => {
        return {
          url: API_ENDPOINTS.FILTER_TAB,
        };
      },
    }),

    // ----------vehicle-image------------//

    get_used_vehicle_image: builder.query<
      ApiResponse<getUsedVehicleImageParams>,
      { vehicleId: string }
    >({
      query: (params) => {
        return {
          url: API_ENDPOINTS.GET_USED_VEHICLE_IMAGE(params.vehicleId),
        };
      },
    }),

    used_vehicle_image: builder.query<ApiResponse<any>, usedVehicleImageParams>(
      {
        query: (params) => {
          return {
            url: API_ENDPOINTS.USED_VEHICLE_IMAGE,
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              vehicleId: params.VehicleId,
              images: params.Images,
            }),
          };
        },
      }
    ),

    delete_used_vehicle_image: builder.mutation<
      ApiResponse<any>,
      { imageId: string }
    >({
      query: ({ imageId }) => ({
        url: API_ENDPOINTS.USED_VEHICLE_IMAGE_DELETE(imageId),
        method: "DELETE",
      }),
    }),
  }),
});

// ------------ hooks export -------------- //
export const {
  useSimilar_vehicleQuery: useSimilarVehicle,
  useFilter_tabQuery: useFilterTab,
  useVehicle_filterQuery: useVehicleFilter,
  useSold_statusMutation: useSoldStatus,
  useGet_edit_vehicleQuery: useGetEditVehicle,
  useDelete_vehicleMutation: useDeleteVehicle,
  useUpdate_used_vehicleMutation: useUpdateUsedVehicle,
  
  useLazyUsed_vehicle_imageQuery: useLazyUsedVehicleImage,
  useGet_used_vehicle_imageQuery: useGetUsedVehicleImage,
  useDelete_used_vehicle_imageMutation: useDeleteUsedVehicleImage,
  usePermium_dealer_vehicleQuery: usePermiumDealerVehicle,
  useRecommended_used_vehicleQuery: useRecommendedUsedVehicle,
} = usedVehicleApi;
