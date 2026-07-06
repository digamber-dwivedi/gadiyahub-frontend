import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query";

export const createBaseQuery = (
  serviceBasePath: string,
): BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> => {

  const isFullUrl = serviceBasePath.startsWith("http");
  const isUsedVehicle = serviceBasePath === "api/used-vehicle";

  // const baseUrl = isUsedVehicle
  //   ? `https://symbol-erp-son-lived.trycloudflare.com/${serviceBasePath}`
  //   : `${process.env.NEXT_PUBLIC_API_BASE_URL}/${serviceBasePath}`;
const baseUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}/${serviceBasePath}`;
  return fetchBaseQuery({
    baseUrl,
    prepareHeaders: async (headers, { getState }) => {
      headers.set("Accept", "application/json");

      const token = (getState() as any).auth?.user?.accessToken;

      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }

      return headers;
    },
  });
};