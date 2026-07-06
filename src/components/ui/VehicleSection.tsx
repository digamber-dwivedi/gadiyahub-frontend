"use client";

import React from "react";
import Link from "next/link";
import { PiCaretDoubleRightDuotone } from "react-icons/pi";

import { SectionWrapper } from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";
import TabsHeader from "@/components/ui/tabs/TabHeader";
import { NewVehicleCardSkeleton } from "@/components/ui";
import CustomEmblaSwiper from "../comman/swiper/CustomEmblaSwiper";

interface VehicleSectionProps<T> {
  title: string;
  subtitle?: string;
  align?: "left" | "center";

  tabs?: string[];
  activeTab?: number;
  onTabChange?: (index: number) => void;
  tabsLoading?: boolean;

  data: T[];
  isLoading: boolean;
  renderCard: (item: T, index: number) => React.ReactNode;

  emptyText?: string;

  navigation?: boolean;

  viewMoreHref?: string;

  bgClassName?: string;
  containerClassName?: string;
}

export function VehicleSection<T>({
  title,
  subtitle,
  align = "left",

  tabs,
  activeTab = 0,
  onTabChange,
  tabsLoading,

  data,
  isLoading,
  renderCard,

  emptyText = "No vehicles found.",

  navigation,

  viewMoreHref,

  bgClassName = "",
  containerClassName = "",
}: VehicleSectionProps<T>) {
  return (
    <SectionWrapper className={`relative ${bgClassName} ${containerClassName}`}>
      {/* Heading */}
      <SectionHeading
        title={title}
        subtitle={subtitle || ""}
        align={align}
        showUnderline={align === "center"}
        titleAs="h2"
        subtitleAs="p"
      />

      {/* Tabs */}
      {tabs && tabs.length > 0 && onTabChange && (
        <TabsHeader
          labels={tabs}
          activeIndex={activeTab}
          onTabClick={onTabChange}
          loading={tabsLoading}
        />
      )}

      {/* Content */}
      {isLoading ? (
        <div className="flex gap-4 overflow-x-auto no-scrollbar">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="sm:w-[300px] w-[270px] flex-shrink-0">
              <NewVehicleCardSkeleton />
            </div>
          ))}
        </div>
      ) : data.length === 0 ? (
        <div className="text-center py-10 text-gray-500 font-medium">
          {emptyText}
        </div>
      ) : (
        <CustomEmblaSwiper
          data={data}
          navigation={navigation}
          renderSlide={renderCard}
        />
      )}

      {/* View More */}
      {viewMoreHref && data.length > 0 && (
        <Link
          href={viewMoreHref}
          className="inline-flex items-center font-bold text-sm text-primary hover:tracking-wider transition-all duration-300 mt-3"
        >
          View More
          <PiCaretDoubleRightDuotone className="ml-1 mt-0.5" size={17} />
        </Link>
      )}
    </SectionWrapper>
  );
}
