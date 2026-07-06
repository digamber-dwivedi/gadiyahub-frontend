import React from "react";

const HsrpInfoSkeleton: React.FC = () => {
  return (
    <div className="relative mx-auto flex flex-col md:flex-row items-center gap-5 lg:gap-10 lg:px-4">
      {/* Left Side Image */}
      <div className="relative flex justify-center items-center w-full md:w-1/2">
        <div className="w-full max-w-[300px] md:max-w-[450px] h-100 bg-gray-300 rounded-lg animate-pulse" />
      </div>

      {/* Right Side Text */}
      <div className="w-full md:w-1/2 space-y-2 sm:space-y-4">
        {/* Title */}
        <div className="space-y-2">
          <div className="w-3/4 h-6 bg-gray-300 rounded animate-pulse" />
          <div className="w-1/2 h-5 bg-gray-300 rounded animate-pulse" />
        </div>

        {/* Description */}
        <div className="space-y-2 mt-2">
          <div className="w-full h-4 bg-gray-300 rounded animate-pulse" />
          <div className="w-full h-4 bg-gray-300 rounded animate-pulse" />
          <div className="w-5/6 h-4 bg-gray-300 rounded animate-pulse" />
        </div>

        {/* Purpose Box */}
        <div className="bg-gray-300 rounded-xl shadow p-4 space-y-2 animate-pulse mt-2">
          <div className="w-1/3 h-4 bg-gray-400 rounded" />
          <div className="space-y-1">
            <div className="w-full h-3 bg-gray-400 rounded" />
            <div className="w-5/6 h-3 bg-gray-400 rounded" />
            <div className="w-4/6 h-3 bg-gray-400 rounded" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HsrpInfoSkeleton;
