import { createApi } from "@reduxjs/toolkit/query/react";
import { createBaseQuery } from "../createBaseQuery";
import { SERVICE_ROOTS } from "../service_roots";
import { modelQuery } from "./models/queries";
import { webModelQuery } from "./web-model/queries";
import { variantQuery } from "./variants/queries";
import { compareModelQuery } from "./compare-model/queries";
import { websiteModelQuery } from "./website-model/queries";
export const newVehicleApiV2 = createApi({
  reducerPath: "new-vehicle-v2",
  baseQuery: createBaseQuery(SERVICE_ROOTS.new_vehicle),
  tagTypes: [
    "Models",
    "Variants",
    "Web Models",
    "Compare Models",
    "Website Models",
  ],
  endpoints: (builder) => ({
    // Models
    ...modelQuery(builder),
    // Web Models
    ...webModelQuery(builder),
    // Website Model - aggregate V2 page APIs
    ...websiteModelQuery(builder),
    // Variants
    ...variantQuery(builder),
    // Compare Models
    ...compareModelQuery(builder),
  }),
});
