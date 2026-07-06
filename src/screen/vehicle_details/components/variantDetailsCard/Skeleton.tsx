"use client";
import React from "react";

const SkeletonRow = ({ className = "" }: { className?: string }) => (
  <div className={`bg-gray-200 animate-pulse rounded ${className}`} />
);

const Skeleton = () => {
  return (
    <div className="bg-gradient-to-br from-slate-50 to-gray-100 lg:rounded-xl overflow-hidden md:mt-0 mt-3 border border-gray-100">
      {/* ===== Header Skeleton ===== */}
      <div className="bg-gradient-to-r from-[#20569C]/80 to-[#1a3f7a]/80 px-3 py-3">
        <div className="flex justify-between items-start">
          <div className="flex-1 space-y-2">
            <SkeletonRow className="h-5 w-3/4 bg-white/30" />
            <SkeletonRow className="h-4 w-1/2 bg-white/30" />

            <div className="flex items-center gap-3 mt-3">
              <div>
                <SkeletonRow className="h-3 w-20 bg-white/30 mb-1" />
                <SkeletonRow className="h-6 w-28 bg-white/40" />
              </div>
              <SkeletonRow className="h-8 w-36 bg-white/30 rounded-lg ml-auto" />
            </div>
          </div>

          {/* Wishlist + Share */}
          <div className="flex gap-3 ml-4">
            <SkeletonRow className="w-8 h-8 rounded-full bg-white/30" />
            <SkeletonRow className="w-8 h-8 rounded-full bg-white/30" />
          </div>
        </div>
      </div>

      {/* ===== Content Skeleton ===== */}
      <div className="px-2 py-2 space-y-3">
        {/* Location & Views */}
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-white rounded-lg p-2 shadow-sm space-y-2">
            <SkeletonRow className="h-3 w-20" />
            <SkeletonRow className="h-4 w-28" />
          </div>

          <div className="bg-white rounded-lg p-2 shadow-sm space-y-2">
            <SkeletonRow className="h-3 w-16" />
            <SkeletonRow className="h-4 w-20" />
          </div>
        </div>

        {/* Variant Select */}
        <div>
          <SkeletonRow className="h-4 w-28 mb-2" />
          <SkeletonRow className="h-10 w-full rounded-lg" />
        </div>

        {/* CTA Button */}
        <SkeletonRow className="h-12 w-full rounded-lg bg-[#20569C]/40" />
      </div>
    </div>
  );
};

export default Skeleton;
