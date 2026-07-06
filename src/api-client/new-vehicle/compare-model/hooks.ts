import { newVehicleApiV2 } from "../rootApi";
export const compareModelApi = {
  similarCompareModels: newVehicleApiV2.useCompareSimilarModelsQuery,
  compareVariants: newVehicleApiV2.useCompareVariantsQuery,
};
