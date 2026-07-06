export const API_ENDPOINTS = {
  BLOG_BASE_URL: "api/blog/",

  //   end-points
  BLOG_CATEGORIES: (id: number) => `web/categories?ContentType=${id}`,
  BLOG_LIST: `web/list`,
  BLOG_DETAILS: (id: string, type: number, lc: string) =>
    `web/detail/${id}?&lc=${lc}`,
  // BLOG_LC: "enum-lookup/content-lang",

  BLOG_LIST_BY_CATEGORY: (lang: string, categoryId: string) =>
    `web/list?ContentLang=${lang}&CategoryIds=${categoryId}`,

  // BLOG_LIKE: () => `like/toggle`
};
