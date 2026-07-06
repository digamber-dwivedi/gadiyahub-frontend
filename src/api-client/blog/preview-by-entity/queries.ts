import { GET } from "@/api-client/requestHelpers";
import { BLOG_ROUTES } from "./routes";
import { BlogPreviewResponse } from "./types";

export const blogPreviewQuery = (builder: any) => ({
  GetPreviewByEntity: GET<BlogPreviewResponse, { entityType: number; entityId: number }>(
    builder,
    BLOG_ROUTES.PREVIEW_BY_ENTITY,
    {
      providesTags: ["blog preview"],
    }
  ),
});
