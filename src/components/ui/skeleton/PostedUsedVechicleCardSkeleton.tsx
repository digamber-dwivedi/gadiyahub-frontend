import React from "react";

const PostedUsedVechicleCardSkeleton = () => {
  return (
    <div className="border border-gray-200 w-full p-3 rounded-xl shadow-sm flex flex-col justify-between gap-2 animate-pulse">
      <div className="bg-gray-200 rounded-xl w-full h-48" />

      <div className="flex flex-col gap-2 mt-2">
        <div className="h-5 bg-gray-200 rounded w-3/4" />
        <div className="h-5 bg-gray-200 rounded w-1/2" />

        <div className="flex justify-between gap-4 border-b border-gray-300 pb-2 mt-2">
          <div className="h-4 bg-gray-200 rounded w-1/4" />
          <div className="h-4 bg-gray-200 rounded w-1/4" />
          <div className="h-4 bg-gray-200 rounded w-1/4" />
        </div>

        <div className="flex justify-between gap-3 mt-2">
          <div className="h-6 bg-gray-200 rounded w-1/4" />
          <div className="h-6 bg-gray-200 rounded w-1/4" />
          <div className="h-6 bg-gray-200 rounded w-1/4" />
        </div>
      </div>
    </div>
  );
};

export default PostedUsedVechicleCardSkeleton;
