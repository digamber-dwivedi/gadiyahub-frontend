import { createApi } from "@reduxjs/toolkit/query/react";
import { createBaseQuery } from "../baseQuery";
import { API_ENDPOINTS } from "@/shared/constants/api/chat";
import {
  ApiResponse,
  createConnectionParams,
  getMessagesItem,
  getMessagesParams,
} from "./types";

export const chatApi = createApi({
  reducerPath: "chatApi",
  baseQuery: createBaseQuery(API_ENDPOINTS.CHAT_BASE_URL),
  endpoints: (builder) => ({
    create_connection: builder.mutation<
      ApiResponse<any>,
      createConnectionParams
    >({
      query: (params) => ({
        url: API_ENDPOINTS.CREATE_CONNECTION,
        method: "POST",
        body: params,
      }),
    }),

    getBuyerConnection: builder.query<ApiResponse<any>, void>({
      query: () => API_ENDPOINTS.BUYER_CONNECTION,
    }),
    getSellerConnection: builder.query<ApiResponse<any>, void>({
      query: () => API_ENDPOINTS.SELLER_CONNECTION,
    }),
    getMessages: builder.query<
      ApiResponse<getMessagesItem[]>,
      getMessagesParams
    >({
      query: ({ connectionId, page = 1, pageSize = 30 }) =>
        `${API_ENDPOINTS.GET_MESSAGES(connectionId)}?page=${page}&pageSize=${pageSize}`,
    }),
  }),
});

export const {
  useGetBuyerConnectionQuery: useGetBuyerConnection,
  useCreate_connectionMutation: useCreateConnection,
  useGetSellerConnectionQuery: useGetSellerConnection,
  useLazyGetMessagesQuery: useLazyGetMessages,
} = chatApi;
