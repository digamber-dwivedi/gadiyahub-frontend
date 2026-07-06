"use client";
import React from "react";
import { SectionWrapper } from "@/components/comman";
import { FiStar, FiChevronDown } from "react-icons/fi";

const SkeletonLine = ({ w = "w-full" }: { w?: string }) => (
  <div className={`h-3 ${w} bg-gray-200 rounded animate-pulse`} />
);

const AccordionSkeleton = () => (
  <div className="border border-gray-200 rounded-xl overflow-hidden">
    {/* Header only (closed state) */}
    <div className="w-full p-3 bg-gray-50 flex justify-between items-center">
      <div className="flex items-center gap-3">
        {/* icon */}
        <div className="w-6 h-6 rounded-full bg-gray-200 animate-pulse" />

        {/* category title */}
        <SkeletonLine w="w-28" />

        {/* count badge */}
        <div className="w-8 h-5 bg-gray-200 rounded-full animate-pulse" />
      </div>

      {/* chevron down (closed) */}
      <FiChevronDown className="text-gray-300" />
    </div>
  </div>
);

const Skeleton = () => {
  return (
    <SectionWrapper className="!bg-white rounded-2xl mb-6 border border-gray-200">
      {/* Title */}
      <h2 className="text-lg md:text-xl font-bold mb-6 flex items-center text-gray-300">
        <FiStar className="mr-2" />
        <SkeletonLine w="w-32" />
      </h2>

      {/* ONLY closed accordions */}
      <div className="space-y-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <AccordionSkeleton key={i} />
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Skeleton;
