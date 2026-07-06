"use client";

import React, { useMemo } from "react";
import VehicleComparison from "../../home/VehicleComparison";
import type { ModelDetailUIModel } from "../data/types";

type Props = {
  data: ModelDetailUIModel;
};

const ModelCompareSection: React.FC<Props> = ({ data }) => {
  if (!data?.compareData?.items?.length) return null;
  const categoryId = data.basicInfo.categoryId;

  // 🔥 ADAPTER
  const initialComparisons = useMemo(() => {
    return data.compareData.items.map((item) => ({  
      modelId: item.current.id,
      modelName: item.current.name,
      modelMinPrice: item.current.pricing?.min,
      modelMaxPrice: item.current.pricing?.max,
      modelImage: item.current.image?.src,
      variantId: item.current.variantSlug,
      variantSlug: item.current.variantSlug,
      categoryName: data.basicInfo.categoryName,
      emi_StartFrom: item.current.emiStart || 0,

      compareModelId: item.competitor.id,
      compareModelName: item.competitor.name,
      compareModelMinPrice: item.competitor.pricing?.min,
      compareModelMaxPrice: item.competitor.pricing?.max,
      compareModelImage: item.competitor.image?.src,
      compareVariantId: item.competitor.variantSlug,
      compareVariantSlug: item.competitor.variantSlug,
      compareCategoryName: data.basicInfo.categoryName,
      compareModel_Emi_StartFrom: item.competitor.emiStart || 0,
    }));
  }, [data]);

  return (
    <VehicleComparison
      categories={[]} // optional if you don't need tabs
      tabLoading={false}
      categoryId={categoryId}
      initialComparisons={initialComparisons}
    />
  );
};

export default ModelCompareSection;