import { newVehicleApiV2 } from "../rootApi";
export const variantApi = {
  listWebBySlug: newVehicleApiV2.useVariantListWebBySlugQuery,
  detailsBySlug: newVehicleApiV2.useVariantDetailsBySlugQuery,
  listByModel: newVehicleApiV2.useVariantListByModelQuery,
  listByModelIdLazy: newVehicleApiV2.useLazyVariantListByModelIdQuery,
  onRoadPrice: newVehicleApiV2.useVariantOnRoadPriceQuery,
};
