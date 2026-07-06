import React from "react";

const SkeletonBox = ({ className }: { className?: string }) => (
  <div className={`bg-gray-200 animate-pulse ${className}`} />
);

const VehicleCompareCardSkeleton: React.FC = () => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-md overflow-hidden">
      <div className="flex relative">
        {/* VS label */}
        <div className="absolute left-1/2 top-[26%] transform -translate-x-1/2 z-10">
          <div className="bg-gray-300 rounded-full px-2 py-2 text-xs font-bold shadow-md text-white">
            VS
          </div>
        </div>

        {/* Left vehicle */}
        <div className="w-1/2 border-r border-gray-100">
          <SkeletonBox className="h-36 w-full" />
          <div className="px-4 pt-4 pb-2">
            <SkeletonBox className="h-4 w-3/4 mb-2" />
            <SkeletonBox className="h-4 w-1/2" />
          </div>
        </div>

        {/* Right vehicle */}
        <div className="w-1/2">
          <SkeletonBox className="h-36 w-full" />
          <div className="px-4 pt-4 pb-2">
            <SkeletonBox className="h-4 w-3/4 mb-2" />
            <SkeletonBox className="h-4 w-1/2" />
          </div>
        </div>
      </div>
      <div className="px-4 pb-4">
        <SkeletonBox className="h-10 w-full rounded-md" />
      </div>
    </div>
  );
};

export default VehicleCompareCardSkeleton;
