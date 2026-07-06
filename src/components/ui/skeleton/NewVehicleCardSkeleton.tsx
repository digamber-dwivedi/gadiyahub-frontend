"use client";

import React from "react";

interface NewVehicleCardSkeletonProps {
  showSpecs?: boolean;
  showAction?: boolean;
}

const SkeletonBlock = ({ className }: { className?: string }) => (
  <div className={`relative overflow-hidden rounded bg-gray-200 ${className}`}>
    {/* Tailwind shimmer */}
    <div className="absolute inset-0 -translate-x-full animate-pulse bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200" />
  </div>
);

const NewVehicleCardSkeleton: React.FC<NewVehicleCardSkeletonProps> = ({
  showSpecs = false,
  showAction = false,
}) => {
  return (
    <div
      className="block relative bg-white rounded-2xl border-2 border-gray-200
                 overflow-hidden md:my-3 my-2 z-1"
    >
      {/* IMAGE SKELETON */}
      <div className="relative w-full h-[180px] bg-gray-100">
        <SkeletonBlock className="w-full h-full rounded-none" />

        {/* EMI badge placeholder */}
        <div className="absolute top-2 left-2">
          <SkeletonBlock className="h-6 w-28 rounded-full" />
        </div>
      </div>

      {/* CONTENT */}
      <div className="px-3 md:px-4 py-2 space-y-2">
        {/* TITLE */}
        <SkeletonBlock className="h-5 w-4/5" />

        {/* PRICE LABEL */}
        <SkeletonBlock className="h-3 w-2/5" />

        {/* PRICE */}
        <SkeletonBlock className="h-6 w-1/2" />

        {/* SPECS */}
        {showSpecs && (
          <div className="flex justify-between pt-1">
            <SkeletonBlock className="h-4 w-20" />
            <SkeletonBlock className="h-4 w-20" />
          </div>
        )}

        {/* CTA */}
        {showAction && <SkeletonBlock className="h-9 w-full mt-2 rounded-lg" />}
      </div>
    </div>
  );
};

export default NewVehicleCardSkeleton;
