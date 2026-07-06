"use client";

import React, { useState } from "react";
import { SectionWrapper } from "@/components/comman";
import CustomEmblaSwiper from "@/components/comman/swiper/CustomEmblaSwiper";
import { SectionHeading } from "@/components/ui/heading";
import TabsHeader from "@/components/ui/tabs/TabHeader";
import { TactorCard } from "@/components/ui";
import { APP_ROUTES } from "@/shared/constants";
import { texts } from "@/shared/ui-texts/texts";
import { useModelTractorHp } from "@/redux/services/new_vehicle";
import Link from "next/link";
import { PiCaretDoubleRightDuotone } from "react-icons/pi";

const categories = [
  "0 - 30 HP",
  "30 - 45 HP",
  "45 - 60 HP",
  "60 - 75 HP",
  "75+ HP",
];

const hpRanges = [
  { min: 0, max: 30 },
  { min: 30, max: 45 },
  { min: 45, max: 60 },
  { min: 60, max: 75 },
  { min: 75, max: 200 },
];

interface TractorProps {
  initialTractors?: any[];
}

export default function Tractors({ initialTractors = [] }: TractorProps) {
  const [activeTab, setActiveTab] = useState(0);

  const { explore, chooseByHP } = texts.home.sections.tractors;

  const { min: MinimumHp, max: MaximumHp } = hpRanges[activeTab] || {
    min: 0,
    max: 30,
  };

  const { data, isLoading } = useModelTractorHp(
    {
      PageNo: 1,
      PageSize: 5,
      MinimumHp,
      MaximumHp,
    },
    {
      skip: activeTab === 0,
    },
  );

  const tractors = activeTab === 0 ? initialTractors : data?.data || [];

  return (
    <SectionWrapper className="bg-gray-100 relative">
      <SectionHeading subtitle={explore} title={chooseByHP} align="left" />

      <TabsHeader
        labels={categories}
        activeIndex={activeTab}
        onTabClick={setActiveTab}
      />

      {isLoading ? (
        <div className="flex gap-4 overflow-x-auto no-scrollbar">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="min-w-[280px] flex-shrink-0">
              <div className="h-[300px] bg-gray-200 animate-pulse rounded-lg"></div>
            </div>
          ))}
        </div>
      ) : tractors.length === 0 ? (
        <div className="w-full py-10 text-center text-gray-500 font-medium text-lg">
          No tractors found for the selected HP range.
        </div>
      ) : (
        <CustomEmblaSwiper
          key={activeTab}
          data={tractors}
          navigation
          renderSlide={(vehicle: any) => (
            <TactorCard
              vehicle={{
                ...vehicle,
                categoryName: vehicle.categoryName ?? "",
                imagePath: vehicle.imagePath ?? "",
                powerValues: vehicle.powerValues ?? 0,
              }}
            />
          )}
        />
      )}

      <Link
        href={`${APP_ROUTES.NEW_VEHICLES_FILTER}?category=Tractor`}
        className="inline-flex items-center font-bold text-sm text-primary hover:tracking-wider transition-all duration-300"
      >
        View More
        <PiCaretDoubleRightDuotone className="ml-1 mt-0.5" size={17} />
      </Link>
    </SectionWrapper>
  );
}
