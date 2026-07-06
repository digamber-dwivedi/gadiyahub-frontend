import { createApi } from "@reduxjs/toolkit/query/react";
import { createBaseQuery } from "../baseQuery";
import { API_ENDPOINTS } from "@/shared/constants/api/blog";
import { ApiResponse, BlogSearchParams } from "./types";

export const blogApi = createApi({
  reducerPath: "blogApi",
  baseQuery: createBaseQuery(API_ENDPOINTS.BLOG_BASE_URL),
  endpoints: (builder) => ({
    blogDetails: builder.query<
      ApiResponse<any>,
      { id: string; type: number; lc: string }
    >({
      query: ({ id, type, lc }) => ({
        url: API_ENDPOINTS.BLOG_DETAILS(id, type, lc),
      }),
    }),

    blogSearch: builder.query<ApiResponse<any>, BlogSearchParams>({
      query: (params) => ({ url: API_ENDPOINTS.BLOG_LIST, params }),
    }),

    blogListByCategory: builder.query<
      ApiResponse<any>,
      { lang: string; categoryId: string }
    >({
      query: ({ lang, categoryId }) => ({
        url: API_ENDPOINTS.BLOG_LIST_BY_CATEGORY(lang, categoryId),
      }),
    }),
  }),
});

export const {
  useBlogDetailsQuery: getBlogDetails,
  useBlogSearchQuery: getBlogSearch,
  useBlogListByCategoryQuery: getBlogListByCategories,
} = blogApi;
