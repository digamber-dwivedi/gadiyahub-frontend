import React from "react";

type Props = {
  imageHeight?: string;
  maxWidthClass?: string;
  small?: boolean;
};

const UsedCardSkeleton: React.FC<Props> = ({
  imageHeight = "h-40",
  maxWidthClass = "max-w-xs",
  small = false,
}) => {
  return (
    <div className={`w-full ${maxWidthClass} mx-auto`}>
      <div className="group bg-white rounded-xl overflow-hidden shadow border border-gray-200 transition-all duration-300">
        {/* image skeleton */}
        <div
          className={`relative w-full ${imageHeight} bg-gray-200 animate-pulse`}
        />

        {/* body */}
        <div className={`px-3 py-2 space-y-${small ? "2" : "3"}`}>
          {/* title */}
          <div
            className={`h-5 bg-gray-200 rounded ${
              small ? "w-1/2" : "w-3/4"
            } animate-pulse`}
          />

          {/* meta chips */}
          <div className="flex flex-wrap text-xs font-semibold text-gray-600 mt-1 gap-2">
            <div className="h-6 w-16 bg-gray-200 rounded animate-pulse" />
            <div className="h-6 w-16 bg-gray-200 rounded animate-pulse" />
            <div className="h-6 w-16 bg-gray-200 rounded animate-pulse" />
            <div className="h-6 w-16 bg-gray-200 rounded animate-pulse" />
            <div className="h-6 w-16 bg-gray-200 rounded animate-pulse" />
          </div>

          {/* price + location */}
          <div className="flex items-center justify-between mt-2">
            <div className="h-6 w-28 bg-gray-200 rounded animate-pulse" />
            <div className="h-4 w-24 bg-gray-200 rounded animate-pulse" />
          </div>

          {/* button */}
          <div className="border-t border-gray-100 pt-2">
            <div className="h-8 bg-gray-200 rounded w-full animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UsedCardSkeleton;
