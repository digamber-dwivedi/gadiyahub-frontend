import { createApi } from "@reduxjs/toolkit/query/react";
import { createBaseQuery } from "../createBaseQuery";
import { SERVICE_ROOTS } from "../service_roots";
import { userMutation } from "./user/mutations";
import { userQuery } from "./user/queries";
import { locationDetailQuery } from "./location-details/queries";

export const accountApiV2 = createApi({
  reducerPath: "account-v2",
  baseQuery: createBaseQuery(SERVICE_ROOTS.account),
  tagTypes: ["user detail", "location details", "user address"],
  endpoints: (builder) => ({
    // user
    ...userMutation(builder),
    ...userQuery(builder),
    // location detail
    ...locationDetailQuery(builder),
  }),
});
