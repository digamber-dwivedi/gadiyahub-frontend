export const API_ENDPOINTS = {
  // PANEL_BASE_URL: "https://localhost:5001/api/panel",
  PANEL_BASE_URL: "api/panel",
  USED_BASE_URL: "",

  CATEGORY: "category",
  CATEGORY_NEW: "category/new",
  CATEGORY_USED: "category/used",
  CATEGORY_ELECTRIC: "category/electric",
  CATEGORY_NEW_ORDER: "category/new-order",
  CATEGORY_ELECTRIC_ORDER: "category/electric-order",

  // compare-model
  COMPARE_MODEL_BY_CATEGORY: "compare-model/web",
  COMPARE_MODEL_VARIANTS: "compare-model/compare-variants",
  SIMILAR_COMPARE_MODEL: (modelId: number) =>
    `/compare-model/similar-compare-models/${modelId}`,
  // brand
  BRAND_BY_CATEGORIES: "brand/by/categories",
  BRAND_BY_CATEGORY_ORDER: "brand/by/category-order",
  BRAND: "brand",
  BRAND_BY_SUBCATEGORY: (id: number) => `brand/by/sub-category/${id}`,
  BRAND_ORDER: "brand/by/category-order",

  // model
  MODEL_BY_BRAND_CATEGORY: `model/by/brand-category/`,
  MODEL_BY_ID: (modelId: number | string) => `models/${modelId}`,
  MODEL_WEB: "model/web",
  ELECTRIC_MODELS: "web-model/electric",
  MODEL_BY_BRAND: (id: number) => `model/by/brand/${id}`,
  MODEL_IMAGES: (modelId: number) => `model-image/${modelId}/all-images`,
  MODEL_TRACTOR_HP: "model/tractor/by/hp",
  MODEL_DETAIL_CARD: (modelId: number) =>
    `web-model/${modelId}/model-overview-card-query`,

  // subCategory
  SUBCATEGORY_BY_CATEGORY: (id: number | string) =>
    `sub-category/by/category/${id}`,
  SUBCATEGORY_BY_CATEGORY_ORDER: (id: number | string) =>
    `sub-category/by/category/${id}/order`,
  // webModel
  WEB_MODEL_FILTER: `web-model/filters`,
  WEB_MODEL_GALLERY: (categoryid: number | string) =>
    `web-model/gallery/${categoryid}`,
  WEB_MODEL_DETAIL: (id: number) => `web-model/detail/${id}`,
  WEB_MODEL_SEARCH: "web-model/search",
  WEB_MODEL_SEARCH_ELECTRIC: "web-model/search/electric",
  WEB_MODEL_SIMILER: (modelId: number) => `web-model/${modelId}/similer`,
  WEB_MODEL_SAFETY_RATING: (
    safetyRating: number,
    Pageno: number,
    Pagesize: number
  ) =>
    `web-model/by/safety-rating?SafetyRating=${safetyRating}&Pageno=${Pageno}&Pagesize=${Pagesize}`,

  // model-feature
  MODEL_FEATURE: (modelId: number) => `model-feature/model/${modelId}`,

  // vehicleVariant
  VEHICLE_VARIANT_DETAIL: (id: number, stateid: number) =>
    `vehicle-variant/details/${id}?stateid=${stateid}`,
  VEHICLE_VARIANT_LIST_BY_MODEL: (id: number) =>
    `vehicle-variant/list-by/model/${id}`,
  VEHICLE_VARIANT_LIST_WEB: (id: number, stateid?: number) =>
    `vehicle-variant/${id}/list-web?stateId=${stateid}`,
  GET_ON_ROAD_PRICE: (id: number, stateid: number) =>
    `vehicle-variant/on-road-price/${id}?stateid=${stateid}`,
  VEHICLE_VARIANT_BY_MODEL: `vehicle-variant/by/model`,
  COMPARE_MODEL_BY_MODELIDS: `compare-model/compare-models`,
  VEHICLE_VARIANT_SPEFICATION: (modelId: number) =>
    `vehicle-variant/spefication/by/${modelId}`,

  // enum-lookup
  FUEL_TYPE_LIST: "enum-lookup/fuel-types",
  TRANSMISSION_LIST: "enum-lookup/transmission",

  // dealer-point
  DEALER_POINT_FILTER: "dealer-point/web",

  // wishList
  WISH_LIST: `user-wish-list`,
  WISH_LIST_MODEL: (modelId: number) => `user-wish-list/${modelId}/model`,
  DELETE_WISH_LIST_MODEL: (modelId: number) =>
    `user-wish-list/${modelId}/model`,
  WISH_LIST_VARIANT: (variantId: number) =>
    `user-wish-list/${variantId}/variant`,
  DELETE_WISH_LIST_VARIANT: (variantId: number) =>
    `user-wish-list/${variantId}/variant`,
};
