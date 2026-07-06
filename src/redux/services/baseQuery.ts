import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { FetchBaseQueryArgs } from "@reduxjs/toolkit/query";

export const createBaseQuery = (basePath: string) => {
  return fetchBaseQuery({
    baseUrl: `https://api.gadiyadekhe.com/${basePath}`,
    prepareHeaders: async (headers, { getState }) => {
      const token = (getState() as any).auth?.user?.accessToken;
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  } as FetchBaseQueryArgs);
};
