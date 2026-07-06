"use client";

import React from "react";
import UnderLineTabs from "@/components/ui/tabs/UnderLineTabs";
import CommonTabs from "@/components/ui/tabs/CommonTabs";
import UsedHeading from "@/components/ui/heading/UsedHeading";

interface Props {
  commonTab: "all" | "automatic" | "manual";
  setCommonTab: (val: "all" | "automatic" | "manual") => void;
  fuelTab: "all" | "petrol" | "diesel";
  setFuelTab: (val: "all" | "petrol" | "diesel") => void;
}

const AllVariantsPrice = ({
  commonTab,
  setCommonTab,
  fuelTab,
  setFuelTab,
}: Props) => {
  const commonTabs = [
    { label: "All", value: "all" },
    { label: "Automatic", value: "automatic" },
    { label: "Manual", value: "manual" },
  ];

  const fuelTabs = [
    { label: "All", value: "all" },
    { label: "Petrol", value: "petrol" },
    { label: "Diesel", value: "diesel" },
  ];

  return (
    <section className="pt-10 md:pt-[60px]">
      <UsedHeading heading="All Varients on-road price In Noida " />

      <div className="space-y-4 sm:space-y-5 pt-4 sm:pt-5">
        <UnderLineTabs
          tabs={fuelTabs}
          activeTab={fuelTab}
          onChange={(value) => setFuelTab(value as any)}
        />

        <div>
          <CommonTabs
            tabs={commonTabs}
            activeTab={commonTab}
            onChange={(value) => setCommonTab(value as any)}
          />

          <div className="w-full h-[1px] bg-[#E1E8ED] mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default AllVariantsPrice;
