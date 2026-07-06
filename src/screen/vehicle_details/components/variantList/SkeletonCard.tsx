import React from "react";

const SkeletonCard = () => (
  <div className="border rounded-xl border-gray-300 p-3 animate-pulse space-y-3 bg-gray-100">
    <div className="flex gap-2 mt-2 justify-between">
      <div className="h-4 w-70 bg-gray-300 rounded" />
      <div className="h-4 w-20 bg-gray-300 rounded" />
    </div>
    <div className="flex gap-2 mt-2 justify-between">
      <div className="h-10 w-16 bg-gray-300 rounded" />
      <div className="h-10 w-16 bg-gray-300 rounded" />
    </div>
  </div>
);

export default SkeletonCard;
