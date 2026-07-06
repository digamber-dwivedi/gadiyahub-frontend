export const API_ENDPOINTS = {
  // USED_PANEL_BASE_URL: "https://localhost:7097/api/used-panel",
  USED_PANEL_BASE_URL: "api/used-panel",

  // vehicle
  VEHICLE_DETAIL: (id: number | string) => `vehicle/${id}`,
  SIMILAR_VEHICLE: "vehicle/similar",
  VEHICLE_FILTER: "vehicle/filter",
  USED_VEHICLE_POST: "vehicle",
  VEHICLE_BY_USER: "vehicle/by-user",
  SOLD_STATUS: (id: string, issold: boolean) =>
    `vehicle/${id}/sold-status?issold=${issold}`,
  UPDATE_STATUS: (id: string, isStatus: boolean) =>
    `vehicle/${id}/update-status?status=${isStatus}`,
  USED_VEHICLE_SEARCH: "vehicle/search",
  GET_EDIT_VEHICLE: (id: string) => `vehicle/${id}/edit`,
  USED_VEHICLE_DELETE: (id: string) => `vehicle/${id}`,
  UPDATE_USED_VEHICLE: (id: string) => `vehicle/${id}`,
  PREMIUM_DEALER_VEHICLE: "vehicle/p-dealer",
  RECOMMENDED_UESD_VEHICLE: "vehicle/recommended",

  // filter Tab
  FILTER_TAB: "filter-tab/dynamic",

  // vehicleInformation
  VEHICLE_INFORMATION: (rcnumber: number | string) =>
    `vehicle-information/${rcnumber}`,

  // category

  USED_CATEGORY: (type: number) => `category/all/${type}`,

  // vehicleImage
  GET_USED_VEHICLE_IMAGE: (vehicleId: string) => `vehicle-image/${vehicleId}`,
  USED_VEHICLE_IMAGE: "vehicle-image",
  USED_VEHICLE_IMAGE_DELETE: (imageId: string) =>
    `vehicle-image/image/${imageId}`,
};
