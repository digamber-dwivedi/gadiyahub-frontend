"use client";
import React from "react";
import SectionWrapper from "@/components/comman/SectionWrapper";

interface VehicleOverviewProps {
  details: { icon: React.ReactNode; label: string; value: string }[];
  title?: string;
}

export default function VehicleOverview({
  details,
  title,
}: VehicleOverviewProps) {
  return (
    <SectionWrapper className="border sm:!p-5 border-gray-200 !my-0 bg-white rounded-xl shadow-sm">
      <h3 className="text-[20px] font-extrabold text-primary capitalize">
        {title?.toLowerCase()} Overview
      </h3>
      <div className="grid sm:grid-cols-2 grid-cols-1 gap-2 mt-4 min-h-[250px]">
        {details.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-3 border-b border-gray-200 p-3 hover:bg-gray-50 transition-shadow"
          >
            <div className="text-gray-400 text-xs">{item.icon}</div>
            <div className="flex justify-between items-center w-full">
              <p className="text-xs font-medium text-gray-600">{item.label}</p>
              <p className="text-sm font-semibold text-primary capitalize">
                {item.value.toLowerCase() || "-"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}
