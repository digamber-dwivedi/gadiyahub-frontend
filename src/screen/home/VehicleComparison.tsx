"use client";

import TabsHeader from "@/components/ui/tabs/TabHeader";
import React from "react";
import { SectionWrapper } from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";
import {
  VehicleCompareCard,
  VehicleCompareCardSkeleton,
} from "@/components/ui";
import { texts } from "@/shared/ui-texts/texts";
import { CategoryCompProps } from "@/types";
import { useCompareModelByCategory } from "@/redux/services/new_vehicle";
import CustomEmblaSwiper from "@/components/comman/swiper/CustomEmblaSwiper";

interface VehicleComparisonProps extends CategoryCompProps {
  initialComparisons?: any[];
}

const VehicleComparison = ({
  categories,
  tabLoading,
  categoryId,
  initialComparisons = [],
}: VehicleComparisonProps) => {
  const [activeTab, setActiveTab] = React.useState(1);

  const { compareFeatures, comparison } = texts.home.sections.utilities;

  const categoryLabels = categories?.map((cat) => cat.name) || [];

  const categoryIds = Array.isArray(categories)
    ? categories.map((cat) => cat.id)
    : [];

  const selectedCategoryId = categoryIds[activeTab] || categoryIds[0];

  const { data, isLoading } = useCompareModelByCategory(
    {
      params: {
        PageNo: 1,
        PageSize: 6,
        CategoryId: selectedCategoryId ? selectedCategoryId : categoryId,
      },
    },
    {
      skip: activeTab === 1,
    },
  );

  const sourceData = activeTab === 1 ? initialComparisons : data?.data || [];

  const vehicleComparisons =
    sourceData?.map((item: any) => ({
      left: {
        id: item.modelId,
        name: item.modelName,
        minPrice: item.modelMinPrice,
        maxPrice: item.modelMaxPrice,
        image: item.modelImage,
        variantId: item.variantId,
        variantSlug: item.variantSlug,
        categoryName: item.categoryName,
        emi_StartFrom: item.emi_StartFrom || 0,
      },
      right: {
        id: item.compareModelId,
        name: item.compareModelName,
        minPrice: item.compareModelMinPrice,
        maxPrice: item.compareModelMaxPrice,
        image: item.compareModelImage,
        variantId: item.compareVariantId,
        variantSlug: item.compareVariantSlug,
        categoryName: item.compareCategoryName,
        emi_StartFrom: item.compareModel_Emi_StartFrom || 0,
      },
    })) || [];

  return (
    <SectionWrapper className="relative bg-primary/10">
      <SectionHeading
        subtitle={compareFeatures}
        title={comparison}
        align="left"
      />

      {categoryLabels.length > 0 && (
        <TabsHeader
          labels={categoryLabels}
          activeIndex={activeTab}
          onTabClick={setActiveTab}
          loading={tabLoading}
        />
      )}

      {isLoading ? (
        <div className="flex gap-4 overflow-x-auto no-scrollbar sm:grid sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="min-w-[350px] flex-shrink-0 sm:min-w-0">
              <VehicleCompareCardSkeleton />
            </div>
          ))}
        </div>
      ) : vehicleComparisons.length === 0 ? (
        <div className="text-center text-gray-700 py-10 font-medium">
          No vehicle comparisons found.
        </div>
      ) : (
        <CustomEmblaSwiper
          key={activeTab}
          data={vehicleComparisons}
          navigation
          renderSlide={(pair, idx) => (
            <VehicleCompareCard key={idx} left={pair.left} right={pair.right} />
          )}
        />
      )}
    </SectionWrapper>
  );
};

export default VehicleComparison;
