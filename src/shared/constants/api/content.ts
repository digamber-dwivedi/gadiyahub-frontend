export const API_ENDPOINTS = {
  CONTENT_BASE_URL: "api/wdc/",

  //   end-points
  USER_FORM_SUBMITION: "user-form-submition",

  // StaticPagePlacement
  STATIC_PAGE_PLACEMENT: (pagekey: string) =>
    `static-page-placement/pagekey?pagekey=${pagekey}`,

  // uploadFile
  DELETE_UPLOAD_FILE: (filePath: string) => `upload-files?filePath=${filePath}`,
};
