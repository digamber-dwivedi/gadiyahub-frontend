import { createApi } from "@reduxjs/toolkit/query/react";
import { createBaseQuery } from "../createBaseQuery";
import { SERVICE_ROOTS } from "../service_roots";
import { dealerProfileQuery } from "./dealer-profile/queries";
import { dealerProfileMutation } from "./dealer-profile/mutations";

export const dealerApi = createApi({
  reducerPath: "dealer",
  baseQuery: createBaseQuery(SERVICE_ROOTS.dealer),
  tagTypes: ["dealer profile"],
  endpoints: (builder) => ({
    ...dealerProfileQuery(builder),
    ...dealerProfileMutation(builder),
  }),
});
