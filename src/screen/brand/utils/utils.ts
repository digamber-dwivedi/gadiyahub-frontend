"use client";

import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useMemo } from "react";
import {
  useBrandOrder,
  useElectricCategoryOrder,
  useNewCategoryOrder,
} from "@/redux/services/new_vehicle";
import { useStaticPagePlacement } from "@/redux/services/content";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { createSectionMap } from "@/shared/utils/createSectionMap";
import { skipToken } from "@reduxjs/toolkit/query";
import { isElectricCategory } from "@/shared/utils/checkElectricCategory";
import { fromSlugToDisplay, slugify } from "@/shared/utils/slugFormat";

export const useBrandsPage = () => {
  const router = useRouter();
  const { category } = useParams<{ category?: string }>(); // ✅ slug only
  const searchParams = useSearchParams();

  const type = searchParams?.get("type") || "new";
  const isElectric = isElectricCategory(category);

  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [showAllBrands, setShowAllBrands] = useState(false);

  // resolved states
  const [activeTab, setActiveTab] = useState<number | null>(null); // categoryId
  const [activeCategory, setActiveCategory] = useState<string | null>(null); // display name

  // ---------------------------
  // Category APIs
  // ---------------------------
  const { data: newCatData } = useNewCategoryOrder(
    isElectric ? skipToken : undefined
  );

  const { data: electricCatData } = useElectricCategoryOrder(
    isElectric ? undefined : skipToken
  );

  const categoryData = isElectric ? electricCatData : newCatData;

  // ---------------------------
  // Resolve categoryId from slug
  // ---------------------------
  const resolvedCategory = useMemo(() => {
    if (!categoryData?.data?.length || !category) return null;

    return categoryData.data.find(
      (cat: any) => slugify(String(cat.name)) === String(category)
    );
  }, [category, categoryData]);

  // ---------------------------
  // Sync state from slug
  // ---------------------------
  useEffect(() => {
    if (!categoryData?.data?.length) return;

    // ✅ slug matched
    if (resolvedCategory) {
      setActiveTab(resolvedCategory.id);
      setActiveCategory(resolvedCategory.name);
      return;
    }

    // ❌ slug not found → still show readable title
    if (category) {
      setActiveTab(null);
      setActiveCategory(fromSlugToDisplay(category));
      return;
    }

    // ✅ no slug → default first category
    const first = categoryData.data[0];
    if (first) {
      setActiveTab(first.id);
      setActiveCategory(first.name);
    }
  }, [resolvedCategory, category, categoryData]);

  const { data: brandData, isLoading } = useBrandOrder(
    activeTab
      ? {
          Pageno: 1,
          Pagesize: 100,
          CategoryId: activeTab,
        }
      : skipToken
  );

  const { data: staticPageData, isLoading: staticPageLoading } =
    useStaticPagePlacement({
      pagekey: STATIC_PAGE_KEY.HOME_PAGE,
    });

  const sectionsMap = createSectionMap(staticPageData?.data?.sections);
  const muviBanner = sectionsMap["MUVI Banner"]?.[0];

  return {
    tabRefs,
    showAllBrands,
    setShowAllBrands,

    categoryData,
    brandData,
    isLoading,

    activeTab,
    setActiveTab,
    activeCategory,
    setActiveCategory,

    muviBanner,
    staticPageLoading,
  };
};
