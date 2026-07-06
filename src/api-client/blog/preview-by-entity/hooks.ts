import { blogApiV2 } from "../rootApi";

export const blogPreviewApi = {
  getPreview: blogApiV2.useGetPreviewByEntityQuery,
}

