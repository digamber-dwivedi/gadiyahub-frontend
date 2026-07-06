const PREFIX = "/vehicle-variant";
export const VARIANTS_ROUTES = {
  MODEL_VARIANT_LIST_WEB: `${PREFIX}/{slug}/list-web-by-slug`,
  VARIANT_LIST_BY_MODEL: `${PREFIX}/list-by/model/slug/{slug}`,
  VARIANT_LIST_BY_MODEL_ID: `${PREFIX}/list-by/model/{modelId}`,
  VARIANT_ON_ROAD_PRICE: `${PREFIX}/on-road-price/slug/{slug}`,
  VARIANT_DETAILS_BY_SLUG: `${PREFIX}/details-by/{slug}`,
};
