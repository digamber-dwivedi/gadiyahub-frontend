"use client";

import React from "react";

const SkeletonBox = ({ className }: { className?: string }) => (
  <div className={`bg-gray-200 animate-pulse rounded ${className}`} />
);

const UsedCardSkeleton = () => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow border border-gray-200 w-full">
      {/* Image Skeleton */}
      <div className="w-full h-48 bg-gray-200 animate-pulse" />

      <div className="px-4 py-2 space-y-2">
        {/* Title */}
        <SkeletonBox className="h-5 w-3/4" />

        {/* Year + Kms */}
        <div className="flex sm:justify-between items-center gap-3">
          <SkeletonBox className="h-6 w-24" />
          <SkeletonBox className="h-6 w-24" />
        </div>

        {/* Fuel + Transmission + Owner */}
        <div className="flex sm:justify-between text-sm text-gray-700 mt-1 gap-3">
          <SkeletonBox className="h-4 w-16" />
          <SkeletonBox className="h-4 w-20" />
          <SkeletonBox className="h-4 w-16" />
        </div>

        {/* Price + Location */}
        <div className="flex items-center justify-between">
          <SkeletonBox className="h-6 w-24" />
          <SkeletonBox className="h-4 w-28" />
        </div>

        {/* Button */}
        <div className="border-t border-gray-200 pt-2">
          <SkeletonBox className="h-10 w-full" />
        </div>
      </div>
    </div>
  );
};

export default UsedCardSkeleton;
