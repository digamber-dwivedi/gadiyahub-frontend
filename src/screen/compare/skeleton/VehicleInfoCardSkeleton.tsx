import React from "react";

const VehicleInfoCardSkeleton: React.FC = () => {
  return (
    <div className="relative bg-white rounded-2xl border border-gray-200 shadow-md p-2 flex flex-col gap-3 w-full animate-pulse">
      {/* Image Placeholder */}
      <div className="w-full h-52 bg-gray-200 rounded-lg"></div>
      {/* Text Placeholder */}
      <div className="flex flex-col gap-1 px-1">
        <div className="flex justify-between items-start">
          <div className="h-4 w-3/4 bg-gray-300 rounded"></div>
        </div>
      </div>
    </div>
  );
};

export default VehicleInfoCardSkeleton;
