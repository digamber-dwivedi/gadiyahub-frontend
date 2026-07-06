import { newVehicleApiV2 } from "../rootApi";
export const modelApi = {
  detailsBySlug: newVehicleApiV2.useModelDetailsBySlugQuery,
  feature: newVehicleApiV2.useModelFeatureQuery,
  images: newVehicleApiV2.useModelImagesQuery,
  imagesv2: newVehicleApiV2.useModelImages_v2Query,
};
