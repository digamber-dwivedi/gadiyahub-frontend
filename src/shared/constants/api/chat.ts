export const API_ENDPOINTS = {
  CHAT_BASE_URL: "api/chat/",

  //   end-points
  CREATE_CONNECTION: "vehicle/connection/create",
  BUYER_CONNECTION: "vehicle/connection/buyer",
  SELLER_CONNECTION: "vehicle/connection/seller",
  GET_MESSAGES: (connectionId: string) => `vehicle/messages/${connectionId}`,
};
