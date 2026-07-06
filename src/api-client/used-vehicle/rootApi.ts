import { createApi } from "@reduxjs/toolkit/query/react";
import { createBaseQuery } from "../createBaseQuery";
import { SERVICE_ROOTS } from "../service_roots";
import { lookupsQuery } from "./lookups/queries";
import { vehicleQuery } from "./vehicle/queries";
import { vehicleMutation } from "./vehicle/mutations";
import { webVehicleQuery } from "./web-vehicle/queries";

export const usedVehicleApiV2 = createApi({
  reducerPath: "used-vehicle-v2",
  baseQuery: createBaseQuery(SERVICE_ROOTS.used_vehicle),
  tagTypes: [
    "Categories",
    "CategoriesAuth",
    "Brands",
    "Models",
    "FuelTypes",
    "VehicleInfo",
    "UserVehicles",
    "UsedVehicleList",
    "UsedVehicleDetail",
  ],
  endpoints: (builder) => ({
    // Lookups
    ...lookupsQuery(builder),
    // Vehicle
    ...vehicleQuery(builder),
    ...vehicleMutation(builder),
    // Web Vehicle
    ...webVehicleQuery(builder),
  }),
});
