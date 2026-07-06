"use client";
import React from "react";

const SkeletonLine: React.FC<{ cls: string }> = ({ cls }) => (
  <div className={`bg-gray-200 animate-pulse rounded ${cls}`} />
);

export default SkeletonLine;
