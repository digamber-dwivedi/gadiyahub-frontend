"use client";
import React, { useCallback, useState } from "react";
import { CategoryCompProps } from "@/types";
import { DesktopCategories, MobileCategories } from "./CategoryLists";
import { useIsDesktop } from "@/shared/utils";

export default function NewVehicleCategoryClient({
  categories,
  tabLoading,
}: CategoryCompProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const skeletonCount = 8;
  const safeCategories = categories ?? [];
  const isDesktop = useIsDesktop(1024);

  const stableSetActive = useCallback((i: number) => setActiveIndex(i), []);

  return isDesktop ? (
    <DesktopCategories
      categories={safeCategories}
      skeletonCount={skeletonCount}
      tabLoading={!!tabLoading}
      activeIndex={activeIndex}
      setActiveIndex={stableSetActive}
    />
  ) : (
    <MobileCategories
      categories={safeCategories}
      skeletonCount={skeletonCount}
      tabLoading={!!tabLoading}
      activeIndex={activeIndex}
      setActiveIndex={stableSetActive}
    />
  );
}
