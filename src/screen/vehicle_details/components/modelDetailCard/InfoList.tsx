"use client";
import React from "react";
import { VehicleCardProps } from "@/types";

type Props = {
  data: VehicleCardProps["data"];
};

const InfoList: React.FC<Props> = ({ data }) => (
  <div className="space-y-3 text-sm text-gray-600">
    <div className="flex justify-between text-xs sm:text-sm">
      <span className="text-primary font-bold">Body Type</span>
      <span className="font-semibold">{data?.bodyType || "N/A"}</span>
    </div>
    <div className="flex justify-between">
      <span className="text-primary font-bold">Total Variants</span>
      <span className="font-semibold">{data?.totalVariants ?? "N/A"}</span>
    </div>
  </div>
);

export default InfoList;
