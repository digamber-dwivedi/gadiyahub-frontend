// mappers/blog.mapper.ts

import { BlogPreviewResponse, BlogPreviewData } from "./types";

export const mapBlogPreview = (
    response?: BlogPreviewResponse
): BlogPreviewData | undefined => {
    if (!response?.data) return undefined;

    return {
        contentId: response.data.contentId,
        entityType: response.data.entityType,
        entityId: response.data.entityId,
        tabs: response.data.tabs ?? [],
        firstSection: response.data.firstSection ?? null,
    };
};