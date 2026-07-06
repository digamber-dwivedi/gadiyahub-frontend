"use client";

import { useMemo } from "react";
import { skipToken } from "@reduxjs/toolkit/query";
import { websiteModelApi } from "@/api-client/new-vehicle/website-model/hooks";
import { DEFAULT_MODEL_STATE_ID } from "./constants";
import { mapWebsiteModelDetail } from "./mappers";
import type { ModelDetailMappingContext, ModelDetailUIModel } from "./types";

type UseModelDetailParams = {
  slug?: string | null;
  stateId?: number | null;
  categorySlug?: string;
  initialData?: ModelDetailUIModel | null;
};

type UseModelDetailResult = {
  data: ModelDetailUIModel | null;
  loading: boolean;
  fetching: boolean;
  error: unknown | null;
  isEmpty: boolean;
  hasData: boolean;
  refetch: () => void;
};

export const useModelDetail = ({
  slug,
  stateId,
  categorySlug = "",
  initialData = null,
}: UseModelDetailParams): UseModelDetailResult => {
  const actualStateId =
    typeof stateId === "number" && stateId > 0 ? stateId : DEFAULT_MODEL_STATE_ID;

  const queryArg = slug
    ? {
        Slug: slug,
        StateId: actualStateId,
      }
    : skipToken;

  const { data: response, error, isLoading, isFetching, refetch } =
    websiteModelApi.detail(queryArg, { refetchOnMountOrArgChange: true });

  const mappedData = useMemo(() => {
    if (!response?.data) return initialData;

    const context: ModelDetailMappingContext = {
      categorySlug,
      stateId: actualStateId,
    };

    return mapWebsiteModelDetail(response.data, context);
  }, [actualStateId, categorySlug, initialData, response?.data]);

  const responseError =
    response?.succeeded === false ? response?.message || "Request failed" : null;
  const activeError = error || responseError;
  const hasData = !!mappedData;

  return {
    data: mappedData,
    loading: isLoading && !hasData,
    fetching: isFetching,
    error: activeError,
    isEmpty: !isLoading && !activeError && !hasData,
    hasData,
    refetch,
  };
};
