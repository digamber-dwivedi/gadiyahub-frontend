// types.ts

export type BlogTab = {
  sectionId: string;
  title: string;
  slug: string;
  displayOrder: number;
};

export type BlogSection = {
  id: string;
  title: string;
  slug: string;
  body: string;
  displayOrder: number;
};

export type BlogPreviewData = {
  contentId: string;
  entityType: number;
  entityId: number;
  tabs: BlogTab[];
  firstSection: BlogSection | null;
};

// reusable wrapper (use everywhere bro)
export type ApiResponse<T> = {
  message: string[];
  succeeded: boolean;
  data: T;
  exception: any;
  code: number;
};

export type BlogPreviewResponse = ApiResponse<BlogPreviewData>;