import { createApi } from "@reduxjs/toolkit/query/react";
import { createBaseQuery } from "../baseQuery";
import { API_ENDPOINTS } from "@/shared/constants/api/content";
import { ApiResponse, StaticPageData, UserFormSubmissionParams } from "./types";

// ✅ API service
export const contentApi = createApi({
  reducerPath: "contentApi",
  baseQuery: createBaseQuery(API_ENDPOINTS.CONTENT_BASE_URL),
  endpoints: (builder) => ({
    // 📨 User form submission (POST)
    userFormSubmition: builder.mutation<
      ApiResponse<any>,
      UserFormSubmissionParams
    >({
      query: (params) => ({
        url: API_ENDPOINTS.USER_FORM_SUBMITION,
        method: "POST",
        body: params,
      }),
    }),

    // 📄 Fetch static page placement (GET)
    staticPagePlacement: builder.query<
      ApiResponse<StaticPageData>,
      { pagekey: string }
    >({
      query: (params) => ({
        url: API_ENDPOINTS.STATIC_PAGE_PLACEMENT(params.pagekey),
      }),
    }),

    delete_upload_file: builder.mutation<
      ApiResponse<any>,
      { filePath: string }
    >({
      query: ({ filePath }) => {
        const url = API_ENDPOINTS.DELETE_UPLOAD_FILE(filePath);
        return {
          url,
          method: "DELETE",
        };
      },
    }),
  }),
});

// ✅ Auto-generated hooks
export const {
  useUserFormSubmitionMutation: useUserFormSubmition,
  useStaticPagePlacementQuery: useStaticPagePlacement,
  useDelete_upload_fileMutation: useDeleteUploadFile,
} = contentApi;
