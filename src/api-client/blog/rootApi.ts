import { createApi } from "@reduxjs/toolkit/query/react";
import { createBaseQuery } from "../createBaseQuery";
import { blogPreviewQuery } from "./preview-by-entity/queries";
import { SERVICE_ROOTS } from "../service_roots";

export const blogApiV2 = createApi({
  reducerPath: "blog-api-v2",
  baseQuery: createBaseQuery(SERVICE_ROOTS.blog),
  tagTypes: ["blog preview"],
  endpoints: (builder) => ({
    ...blogPreviewQuery(builder),
  }),
});
