export type ApiResponse<T> = {
  message: string[];
  succeeded: boolean;
  data: T;
  exception: any;
  code: number;
};

export type UserFormSubmissionParams = {
  formDefinitionId: string;
  submittedDataJson: string;
  phoneNumber: string;
  description: string;
};

export type MediaItem = {
  mediaKey: string;
  url: string;
  type: number;
  altText: string;
  thumbnailUrl: string;
  externalLink: string;
  order: number;
};

export type Section = {
  sectionKey: string;
  mediaItems: MediaItem[];
  order: number;
};

export type StaticPageData = {
  id: string;
  pageKey: string;
  placementKey: string;
  sections: Section[];
};
