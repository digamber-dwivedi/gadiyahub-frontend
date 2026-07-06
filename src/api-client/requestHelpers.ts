// api-client/requestHelpers/http.ts

import type { EndpointBuilder, BaseQueryFn } from "@reduxjs/toolkit/query";
import { buildUrl, UrlParams } from "@/shared/utils/buildUrl";
import type { SafeQueryExtra, SafeMutationExtra } from "./types";

/* ============================== GET ============================== */

export const GET = <TResponse, TParams extends UrlParams = UrlParams>(
  builder: EndpointBuilder<BaseQueryFn, string, string>,
  template: string,
  extra?: SafeQueryExtra<TParams, TResponse>
) =>
  builder.query<TResponse, TParams>({
    query: (params) => buildUrl(template, params),
    ...extra,
  });

/* ============================== POST ============================== */

export const POST = <
  TResponse,
  TBody extends Record<string, any> = Record<string, any>,
  TParams extends UrlParams = UrlParams
>(
  builder: EndpointBuilder<BaseQueryFn, string, string>,
  template: string,
  extra?: SafeMutationExtra<{ params?: TParams; body?: TBody }, TResponse>
) =>
  builder.mutation<TResponse, { params?: TParams; body?: TBody }>({
    query: ({ params = {}, body = {} } = {}) => ({
      url: buildUrl(template, params),
      method: "POST",
      body,
    }),
    ...extra,
  });

/* ============================== PUT ============================== */

export const PUT = <
  TResponse,
  TBody extends Record<string, any> = Record<string, any>,
  TParams extends UrlParams = UrlParams
>(
  builder: EndpointBuilder<BaseQueryFn, string, string>,
  template: string,
  extra?: SafeMutationExtra<{ params?: TParams; body?: TBody }, TResponse>
) =>
  builder.mutation<TResponse, { params?: TParams; body?: TBody }>({
    query: ({ params = {}, body = {} } = {}) => ({
      url: buildUrl(template, params),
      method: "PUT",
      body,
    }),
    ...extra,
  });

/* ============================== DELETE ============================== */

export const DELETE = <TResponse, TParams extends UrlParams = UrlParams>(
  builder: EndpointBuilder<BaseQueryFn, string, string>,
  template: string,
  extra?: SafeMutationExtra<{ params?: TParams }, TResponse>
) =>
  builder.mutation<TResponse, { params?: TParams }>({
    query: ({ params = {} } = {}) => ({
      url: buildUrl(template, params),
      method: "DELETE",
    }),
    ...extra,
  });
