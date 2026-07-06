"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { skipToken } from "@reduxjs/toolkit/query";
import {
  useSubcategoryByCategory,
  useBrandBySubcategory,
  useBrandByCategories,
  useLazyWebModelFilter,
  useElectricCategories,
} from "@/redux/services/new_vehicle";
import { WebModelFilterItem } from "@/redux/services/new_vehicle/types";
import { Filters } from "../type";

export const useElectricFilters = () => {
  const router = useRouter();

  const [filters, setFilters] = useState<Filters>({ price: [0, 100000000] });
  const [priceDraft, setPriceDraft] = useState<[number, number]>([
    0, 100000000,
  ]);
  const [cards, setCards] = useState<WebModelFilterItem[]>([]);
  const [topSelling, setTopSelling] = useState<WebModelFilterItem[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [initialLoading, setInitialLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const categoriesData = useElectricCategories().data?.data || [];
  const selectedCategoryId = filters.category?.id;
  const subcategoriesData =
    useSubcategoryByCategory(
      selectedCategoryId ? { id: selectedCategoryId } : skipToken
    ).data?.data || [];
  const selectedSubCategoryId = filters.subcategory?.id;
  const brandsBySubcategoryData =
    useBrandBySubcategory(
      selectedSubCategoryId ? { id: selectedSubCategoryId } : skipToken
    ).data?.data || [];
  const brandsByCategoryData =
    useBrandByCategories(
      selectedCategoryId ? { categoryIds: [selectedCategoryId] } : skipToken
    ).data?.data || [];
  const brandsData = selectedSubCategoryId
    ? brandsBySubcategoryData
    : brandsByCategoryData;

  // hydrate filters from URL
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const minPrice = params.get("minPrice")
      ? Number(params.get("minPrice"))
      : 0;
    const maxPrice = params.get("maxPrice")
      ? Number(params.get("maxPrice"))
      : 100000000;
    setFilters({
      category: params.get("category")
        ? { id: 0, name: params.get("category")! }
        : undefined,
      subcategory: params.get("subcategory")
        ? { id: 0, name: params.get("subcategory")! }
        : undefined,
      brand: params.get("brand")
        ? { id: 0, name: params.get("brand")! }
        : undefined,
      price: [minPrice, maxPrice],
    });
    setPriceDraft([minPrice, maxPrice]);
    setHydrated(true);
  }, []);

  // match actual data once loaded …
  useEffect(() => {
    if (!hydrated) return;
    const matchItem = (
      data: any[],
      prevItem: { id: number; name: string } | undefined
    ) =>
      prevItem?.id === 0
        ? data.find((d) => d.name === prevItem.name)
        : prevItem;

    const updated: Filters = {
      category: matchItem(categoriesData, filters.category) || filters.category,
      subcategory:
        matchItem(subcategoriesData, filters.subcategory) ||
        filters.subcategory,
      brand: matchItem(brandsData, filters.brand) || filters.brand,
      price: filters.price,
    };

    const changed =
      updated.category !== filters.category ||
      updated.subcategory !== filters.subcategory ||
      updated.brand !== filters.brand;

    if (changed) setFilters(updated);
  }, [hydrated, categoriesData, subcategoriesData, brandsData]);

  // sync filters → URL
  useEffect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams();
    if (filters.category) params.set("category", filters.category.name);
    if (filters.subcategory)
      params.set("subcategory", filters.subcategory.name);
    if (filters.brand) params.set("brand", filters.brand.name);
    if (filters.price[0] !== 0)
      params.set("minPrice", filters.price[0].toString());
    if (filters.price[1] !== 100000000)
      params.set("maxPrice", filters.price[1].toString());
    router.replace(`${window.location.pathname}?${params.toString()}`);
  }, [filters, router, hydrated]);

  // fetch cards
  const [fetchCardsTrigger] = useLazyWebModelFilter();
  const fetchCards = async (pageNo: number, filters: Filters) => {
    if (pageNo > totalPages) return;
    if (pageNo === 1) {
      setInitialLoading(true);
    } else {
      setLoadingMore(true);
    }

    try {
      const body: any = {
        PageNo: pageNo,
        PageSize: 12,
        CategoryId: filters.category?.id || 9,
        SubcategoryId: filters.subcategory?.id,
        BrandId: filters.brand?.id,
      };
      if (filters.price[0] !== 0 || filters.price[1] !== 100000000) {
        body.MinPrice = filters.price[0];
        body.MaxPrice = filters.price[1];
      }

      const response = await fetchCardsTrigger(body).unwrap();

      setCards((prev) => {
        if (pageNo === 1) {
          return response.data;
        }
        const merged = [...prev, ...response.data];
        const topSellingIds = new Set(topSelling.map((t) => t.id));
        const filtered = merged.filter((c) => !topSellingIds.has(c.id));
        return Array.from(new Map(filtered.map((c) => [c.id, c])).values());
      });

      setTotalPages(response.totalpages || 1);
    } catch (err) {
      console.error(err);
    } finally {
      setInitialLoading(false);
      setLoadingMore(false);
    }
  };

  const fetchTopSelling = async (filters: Filters) => {
    try {
      const body: any = {
        PageNo: 1,
        PageSize: 12,
        IsTopSelling: true,
        CategoryId: filters.category?.id || 9,
        SubcategoryId: filters.subcategory?.id,
        BrandId: filters.brand?.id,
      };
      if (filters.price[0] !== 0 || filters.price[1] !== 100000000) {
        body.MinPrice = filters.price[0];
        body.MaxPrice = filters.price[1];
      }

      const response = await fetchCardsTrigger(body).unwrap();
      setTopSelling(response.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  // when filters change → refetch
  useEffect(() => {
    if (!hydrated) return;
    const timeout = setTimeout(() => {
      setPage(1);
      setCards([]);
      fetchTopSelling(filters).then(() => {
        fetchCards(1, filters);
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 300);
    return () => clearTimeout(timeout);
  }, [filters, hydrated]);

  // listen to window scroll
  useEffect(() => {
    const onScroll = () => {
      if (loadingMore) return;
      if (page >= totalPages) return;

      const scrollTop = window.scrollY;
      const clientHeight = window.innerHeight;
      const scrollHeight = document.documentElement.scrollHeight;

      if (scrollTop + clientHeight >= scrollHeight - 50) {
        fetchCards(page + 1, filters);
        setPage((prev) => prev + 1);
      }
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, [loadingMore, page, totalPages, filters]);

  const clearAll = () => {
    setFilters({
      category: undefined,
      subcategory: undefined,
      brand: undefined,
      price: [0, 100000000],
    });
    setPriceDraft([0, 100000000]);
  };

  const handleSliderRelease = () => {
    setFilters((prev) => ({ ...prev, price: priceDraft }));
  };

  return {
    filters,
    setFilters,
    priceDraft,
    setPriceDraft,
    categoriesData,
    subcategoriesData,
    brandsData,
    cards,
    topSelling,
    initialLoading,
    loadingMore,
    filtersOpen,
    setFiltersOpen,
    clearAll,
    handleSliderRelease,
  };
};
