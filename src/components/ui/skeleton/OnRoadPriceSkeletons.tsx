import React from "react";

export const SkeletonPriceBreakdown = () => {
  return (
    <div className="mt-4 bg-gray-100 sm:p-4 p-2 rounded-xl space-y-3 animate-pulse">
      {Array(6)
        .fill(0)
        .map((_, idx) => (
          <div key={idx} className="flex justify-between">
            <div className="h-4 bg-gray-300 rounded w-1/2" />
            <div className="h-4 bg-gray-300 rounded w-1/4" />
          </div>
        ))}
      <hr />
      <div className="flex justify-between">
        <div className="h-4 bg-gray-300 rounded w-1/2" />
        <div className="h-4 bg-gray-300 rounded w-1/4" />
      </div>
      <div className="flex justify-between">
        <div className="h-4 bg-gray-300 rounded w-1/2" />
        <div className="h-4 bg-gray-300 rounded w-1/3" />
      </div>
    </div>
  );
};

export const SkeletonVariantCard = () => {
  return (
    <div className="border border-gray-300 rounded-xl sm:p-4 p-2 shadow-sm mb-4 animate-pulse">
      <div className="flex justify-between items-center">
        <div className="w-[25%] space-y-2">
          <div className="h-4 bg-gray-300 rounded w-3/4" />
          <div className="h-3 bg-gray-200 rounded w-2/3" />
        </div>
        <div className="space-y-1 text-right">
          <div className="h-4 bg-gray-300 rounded w-20" />
          <div className="h-3 bg-gray-200 rounded w-24 mx-auto" />
        </div>
        <div className="hidden sm:block">
          <div className="h-8 bg-gray-300 rounded w-24" />
        </div>
        <div className="h-5 w-5 bg-gray-300 rounded-full" />
      </div>
    </div>
  );
};
