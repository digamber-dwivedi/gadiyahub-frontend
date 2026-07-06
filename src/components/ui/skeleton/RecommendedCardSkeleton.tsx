import React from "react";

const RecommendedCardSkeleton = () => {
  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-md animate-pulse overflow-hidden">
      <div className="w-full h-[280px] bg-gray-200" />
      <div className="py-2 px-4 space-y-2">
        <div className="h-4 bg-gray-300 rounded w-3/4" />
        <div className="h-4 bg-gray-300 rounded w-1/2" />
        <div className="h-10 bg-gray-300 rounded mt-2" />
      </div>
    </div>
  );
};

export default RecommendedCardSkeleton;
