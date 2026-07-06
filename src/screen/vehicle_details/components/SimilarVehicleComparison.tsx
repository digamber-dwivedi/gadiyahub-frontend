import React from "react";
import { CustomSwiper, SectionWrapper } from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";
import {
  VehicleCompareCard,
  VehicleCompareCardSkeleton,
} from "@/components/ui";
import { compareSliderBreakpoints } from "@/shared/constants";
import { texts } from "@/shared/ui-texts/texts";
import { compareModelApi } from "@/api-client/new-vehicle";

const SimilarVehicleComparison = ({ slug }: { slug: string }) => {
  const { comparison } = texts.home.sections.utilities;

  const { data, isLoading } = compareModelApi.similarCompareModels({
    pageno: 1,
    pagesize: 10,
    slug: slug,
  });

  const vehicleComparisons =
    data?.data?.map((item: any) => ({
      left: {
        id: item.modelId,
        name: item.modelName,
        minPrice: item.modelMinPrice,
        maxPrice: item.modelMaxPrice,
        image: `${item.modelImage}`,
        variantId: item.variantId,
        categoryName: item.categoryName,
        variantSlug: item.variantSlug,
        emi_StartFrom: item.emi_StartFrom || 0,
      },
      right: {
        id: item.compareModelId,
        name: item.compareModelName,
        minPrice: item.compareModelMinPrice,
        maxPrice: item.compareModelMaxPrice,
        image: `${item.compareModelImage}`,
        variantId: item.compareVariantId,
        categoryName: item.compareCategoryName,
        variantSlug: item.compareVariantSlug,
        emi_StartFrom: item.compareModel_Emi_StartFrom || 0,
      },
    })) || [];

  if (vehicleComparisons && vehicleComparisons?.length === 0) return;

  return (
    <SectionWrapper className="relative bg-primary/10">
      <SectionHeading
        subtitle={`Top compare ${vehicleComparisons[0].left.name} with similar`}
        title={comparison}
        align="left"
        titleAs="h2"
        subtitleAs="p"
      />
      {isLoading ? (
        <div className="flex gap-4 overflow-x-auto no-scrollbar sm:grid sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="min-w-[350px] flex-shrink-0 sm:min-w-0">
              <VehicleCompareCardSkeleton />
            </div>
          ))}
        </div>
      ) : vehicleComparisons && vehicleComparisons.length === 0 ? (
        <div className="text-center text-gray-700 py-10 font-medium">
          No vehicle comparisons found.
        </div>
      ) : (
        <CustomSwiper
          breakpoints={compareSliderBreakpoints}
          data={vehicleComparisons}
          loading={false}
          navigation={true}
          renderSlide={(pair, idx) => (
            <VehicleCompareCard key={idx} left={pair.left} right={pair.right} />
          )}
        />
      )}
    </SectionWrapper>
  );
};
export default SimilarVehicleComparison;
