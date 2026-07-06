"use client";
import React from "react";

const VehicleCardSkeleton: React.FC = () => (
  <div className="w-full bg-white rounded-2xl border border-gray-200 shadow-md overflow-hidden animate-pulse">
    {/* IMAGE AREA + TOP ACTION PLACEHOLDERS */}
    <div className="relative group">
      {/* Responsive image — fixed height on xs, 3:2 aspect on sm+ */}
      <div className="w-full aspect-[3/2] bg-gray-200 " />

      {/* top-right action placeholders */}
      <div className="absolute top-3 right-3 flex items-center gap-2">
        {/* remove icon placeholder (visible on sm+) */}
        <div className="hidden sm:inline-flex h-8 w-8 rounded-full bg-gray-200 border border-gray-200" />

        {/* edit/change compact placeholder for xs */}
        <div className="sm:hidden h-8 w-20 rounded-lg bg-gray-200" />
      </div>

      {/* title placeholder */}
      <div className="px-3 md:px-4 pt-3 pb-2">
        <div className="h-5 w-3/4 bg-gray-200 rounded" />
      </div>
    </div>

    {/* BODY */}
    <div className="sm:pb-3 pb-2 px-2 lg:px-3 pt-0">
      {/* price + get on road */}
      <div className="flex flex-col lg:flex-row md:items-center md:justify-between sm:gap-2 gap-1">
        <div className="flex-1">
          <div className="sm:h-6 h-4 w-1/3 bg-gray-200 rounded" />
        </div>

        <div className="flex-shrink-0 w-full md:w-auto">
          <div className="sm:h-6 h-4 w-full md:w-36 bg-gray-200 rounded mt-1 md:mt-0" />
        </div>
      </div>

      {/* variant select + change button skeleton */}
      <div className="xl:flex flex-row mt-3 sm:gap-3 gap-1.5">
        <div className="w-full xl:w-1/2">
          <div className="sm:h-10 h-6 w-full bg-gray-200 rounded-xl" />
        </div>

        <div className="w-full xl:w-1/2 mt-2 xl:mt-0 hidden sm:flex">
          <div className="hsm:h-10 h-6 w-full bg-gray-200 rounded-xl" />
        </div>
      </div>
    </div>
  </div>
);

export default VehicleCardSkeleton;
