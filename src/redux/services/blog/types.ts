export type ApiResponse<T> = {
  message: string[];
  succeeded: boolean;
  data: T;
  exception: any;
  code: number;
};

export type BlogCategories = {
  id:number
};
export type BlogItem = {
  id: number;
  image: string;
  date: string;
  title: string;
  description: string;
  link: string;
};
export interface BlogSearchParams {
  ContentLang: string;
  SearchTerm?: string;
}