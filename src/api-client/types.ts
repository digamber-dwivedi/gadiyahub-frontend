// api-client/requestHelpers/types.ts

import type {
  BaseQueryFn,
  QueryDefinition,
  MutationDefinition,
} from "@reduxjs/toolkit/query";

/**
 * 🚨 Omit dangerous fields that RTK controls internally
 */
export type SafeQueryExtra<TArg, TResult> = Omit<
  QueryDefinition<TArg, BaseQueryFn, any, TResult>,
  "query" | "queryFn" | "type"
>;

export type SafeMutationExtra<TArg, TResult> = Omit<
  MutationDefinition<TArg, BaseQueryFn, any, TResult>,
  "query" | "queryFn" | "type"
>;

export type ApiResponse<T> = {
  message?: string[];
  succeeded?: boolean;

  data: T;

  pageNo?: number;
  pageSize?: number;
  pagesize?: number;
  totalPages?: number;
  totalpages?: number;
  totalRecords?: number;

  exception?: any;
  code?: number;
};
