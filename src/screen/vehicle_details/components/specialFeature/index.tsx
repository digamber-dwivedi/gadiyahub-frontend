import React from "react";
import { CustomSwiper, SectionWrapper } from "@/components/comman";
import {
  SpecialFeature as FeatureProps,
  VariantSpecialFeatureProps,
} from "@/types";
import SkeletonCard from "./Skeleton";
import FeatureCard from "./FeatureCard";

const SpecialFeature: React.FC<VariantSpecialFeatureProps> = ({
  name,
  variantSpecialFeatures,
  isLoading = false,
}) => {
  const hasData = variantSpecialFeatures && variantSpecialFeatures.length > 0;

  return (
    <SectionWrapper className="border sm:!p-6 p-4 border-gray-200 bg-white rounded-2xl shadow-md">
      <h2 className="sm:text-2xl text-lg font-bold mb-4">
        <span className="text-primary">{isLoading ? "Loading" : name}</span>{" "}
        Special Features
      </h2>

      {isLoading ? (
        <div className="flex sm:gap-3 gap-2 overflow-x-auto no-scrollbar">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : hasData ? (
        <CustomSwiper
          breakpoints={{
            400: { slidesPerView: 3, spaceBetween: 10 },
            320: { slidesPerView: 2, spaceBetween: 5 },
          }}
          data={variantSpecialFeatures}
          navigation={true}
          renderSlide={(item: FeatureProps) => <FeatureCard item={item} />}
        />
      ) : (
        <div className="text-gray-500 py-6 text-center">
          No special features available.
        </div>
      )}
    </SectionWrapper>
  );
};
export default SpecialFeature;
