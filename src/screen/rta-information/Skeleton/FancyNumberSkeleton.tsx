import React from "react";

const FancyNumberSkeleton: React.FC = () => {
  return (
    <div className="mx-auto grid md:grid-cols-2 gap-10 sm:px-6 items-center">
      {/* Left Image Skeleton */}
      <div className="flex justify-center">
        <div className="w-full h-100 bg-gray-300 rounded-lg animate-pulse" />
      </div>

      {/* Right Content Skeleton */}
      <div className="space-y-4 sm:space-y-6">
        {/* Heading Skeleton */}
        <div className="w-3/4 h-6 bg-gray-300 rounded animate-pulse" />
        {/* Paragraph Skeleton */}
        <div className="space-y-2">
          <div className="w-full h-4 bg-gray-300 rounded animate-pulse" />
          <div className="w-5/6 h-4 bg-gray-300 rounded animate-pulse" />
        </div>

        {/* Content Box Skeleton */}
        <div className="bg-gray-300/70 rounded-xl sm:p-5 animate-pulse space-y-2">
          <div className="w-1/2 h-5 bg-gray-400 rounded" />
          <div className="space-y-1">
            <div className="w-full h-3 bg-gray-400 rounded" />
            <div className="w-full h-3 bg-gray-400 rounded" />
            <div className="w-3/4 h-3 bg-gray-400 rounded" />
          </div>

          {/* Examples Skeleton */}
          <div className="mt-2 space-y-1">
            <div className="w-1/3 h-4 bg-gray-400 rounded" />
            {Array.from({ length: 4 }).map((_, idx) => (
              <div key={idx} className="w-full h-3 bg-gray-300 rounded" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FancyNumberSkeleton;
