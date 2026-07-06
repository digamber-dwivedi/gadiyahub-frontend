import React from "react";

export const SkeletonCircle: React.FC = () => (
  <div className="sm:w-10 w-8 h-8 sm:h-10 rounded-full bg-gray-300 animate-pulse" />
);

export const SkeletonImage: React.FC = () => (
  <div className="w-full h-[180px] sm:h-[220px] bg-gray-200 rounded-lg animate-pulse" />
);

export const SkeletonText: React.FC = () => (
  <div className="h-4 w-28 bg-gray-200 mt-2 rounded animate-pulse" />
);
