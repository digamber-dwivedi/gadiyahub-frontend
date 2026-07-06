import React from "react";

const HsrpFeaturesSkeleton: React.FC = () => {
  return (
    <div className="relative mx-auto grid lg:grid-cols-2 gap-3 sm:gap-6 md:gap-12 lg:px-6 items-center">
      {/* Left Side Features */}
      <div className="md:space-y-6 space-y-2 bg-white p-3 sm:p-4 rounded-2xl">
        {/* Title Skeleton */}
        <div className="w-3/4 h-8 bg-gray-300 rounded animate-pulse mb-6" />

        {/* Features List Skeleton */}
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="flex items-start gap-2 sm:gap-5 sm:p-1"
          >
            {/* Number Circle Skeleton */}
            <div className="sm:w-10 w-8 sm:h-10 h-8 flex-shrink-0 bg-gray-300 rounded-full animate-pulse" />

            {/* Text Skeleton */}
            <div className="flex-1 space-y-2">
              <div className="w-3/4 h-4 bg-gray-300 rounded animate-pulse" />
              <div className="w-full h-3 bg-gray-300 rounded animate-pulse" />
            </div>
          </div>
        ))}
      </div>

      {/* Right Side Image Skeleton */}
      <div className="flex justify-center max-lg:hidden">
        <div className="w-[400px] h-[300px] bg-gray-300 rounded-2xl animate-pulse" />
      </div>
    </div>
  );
};

export default HsrpFeaturesSkeleton;
