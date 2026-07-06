"use client";
import React, { useState, useMemo } from "react";
import UsedHeading from "@/components/ui/heading/UsedHeading";
import UnderLineTabs from "@/components/ui/tabs/UnderLineTabs";
import VariantCompareCard from "./VarientCompareCard";
import type { VariantType } from "./types/Variants";

interface CompareVariantsItem {
  id: number;
  variantName: string;
  slug: string;
  fuelType: string;
  transmission: string;
  price: string;
  isSelected: boolean;
}

interface CompareVarientsProps {
  modelName?: string;
  variants?: CompareVariantsItem[];
  fuelTypes?: string[];
}

const CompareVarients: React.FC<CompareVarientsProps> = ({
  modelName = "",
  variants,
  fuelTypes,
}) => {
  const tabs = useMemo(() => {
    const base = [{ label: "All", value: "all" }];
    const fuels = fuelTypes ?? [];
    const uniqueFuels = fuels.length > 0
      ? fuels
      : [...new Set((variants ?? []).map((v) => v.fuelType).filter(Boolean))];

    uniqueFuels.forEach((fuel) => {
      base.push({ label: fuel, value: fuel.toLowerCase() });
    });

    return base;
  }, [fuelTypes, variants]);

  const [activeTab, setActiveTab] = useState<string>("all");
  const [selectedIds, setSelectedIds] = useState<number[]>([]);

  const mappedVariants: VariantType[] = useMemo(
    () =>
      (variants ?? []).map((v) => ({
        id: v.id,
        name: v.variantName,
        fuel: v.fuelType,
        transmission: v.transmission,
        price: v.price,
        emi: "",
        isCurrent: v.isSelected,
      })),
    [variants],
  );

  const filteredData = useMemo(() => {
    if (activeTab === "all") return mappedVariants;
    return mappedVariants.filter(
      (item) => item.fuel.toLowerCase() === activeTab,
    );
  }, [activeTab, mappedVariants]);

  const handleSelect = (id?: number) => {
    if (!id) return;
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  if (!variants || variants.length === 0) return null;

  return (
    <section className="flex flex-col gap-4 sm:gap-5 py-10 md:py-[60px]">
      <UsedHeading
        heading={`Compare ${modelName ? modelName + " " : ""}Variants`}
      />

      {tabs.length > 1 && (
        <UnderLineTabs
          tabs={tabs}
          activeTab={activeTab}
          onChange={(value) => setActiveTab(value)}
        />
      )}

      <div className="w-full overflow-hidden">
        <div className="flex h-fit">
          {filteredData?.length > 0 && (
            <div className="sticky left-0 z-30 bg-white">
              <VariantCompareCard
                data={filteredData[0]}
                isSticky={true}
                isSelected={selectedIds.includes(filteredData[0].id)}
                onSelect={() => handleSelect(filteredData[0]?.id)}
              />
            </div>
          )}

          <div className="flex overflow-x-auto scroll-smooth gap-4 w-full pl-3 sm:pl-4 no-scrollbar">
            {filteredData.slice(1).map((item) => (
              <VariantCompareCard
                key={item.id}
                data={item}
                isSelected={selectedIds.includes(item.id)}
                onSelect={() => handleSelect(item.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompareVarients;
