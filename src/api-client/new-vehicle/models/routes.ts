const PREFIX = "/model";
export const MODEL_ROUTES = {
  DETAILS_BY_SLUG: `${PREFIX}/by-slug/{slug}`,

  // model feature
  FEATURE: `model-feature/model/slug/{slug}`,
  ALL_IMAGES_BY_SLUG: `model-image/{slug}/all-images-by-slug`,
  ALL_IMAGES_BY_SLUG_v2: `model-image/{slug}/all-images-by-slug-v2`,
};

