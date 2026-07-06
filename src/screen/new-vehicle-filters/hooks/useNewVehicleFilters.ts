"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { skipToken } from "@reduxjs/toolkit/query";
import {
  useBrandBySubcategory,
  useFuelTypeList,
  useTransmissionList,
  useLazyWebModelFilter,
  useNewCategoryOrder,
  useSubcategoryByCategoryOrder,
  useBrandByCategoryOrder,
  useElectricCategories,
} from "@/redux/services/new_vehicle";
import { WebModelFilterItem } from "@/redux/services/new_vehicle/types";
import { Filters } from "../type";

// common helper for case-insensitive + trim matching
const normalizeName = (value?: string | null) =>
  (value ?? "").trim().toLowerCase();

export const useVehicleFilters = () => {
  const pathname = usePathname() || "";
  const isElectric = pathname.includes("/electric-vehicle");
  const router = useRouter();

  const [filters, setFilters] = useState<Filters>({ price: [0, 100000000] });
  const [priceDraft, setPriceDraft] = useState<[number, number]>([
    0, 100000000,
  ]);
  const [cards, setCards] = useState<WebModelFilterItem[]>([]);
  const [topSelling, setTopSelling] = useState<WebModelFilterItem[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalRecords, setTotalRecords] = useState(0);
  const [initialLoading, setInitialLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [resolved, setResolved] = useState(false);

  const requestInFlight = useRef(false);

  // helpers for single-effect parsing / timeout
  const initialParseRef = useRef(false);
  const parseTimestampRef = useRef<number | null>(null);
  // record which params were present at initial parse so we only wait for those keys
  const initialParamsRef = useRef<Set<string>>(new Set());

  // choose categories source based on mode
  const categoriesData = isElectric
    ? useElectricCategories().data?.data || []
    : useNewCategoryOrder().data?.data || [];

  const rawFuelTypesData = isElectric ? [] : useFuelTypeList().data || [];
  const fuelTypesData = rawFuelTypesData.filter(
    (f) => normalizeName(f.name) !== "electric"
  );

  const { data: transmissions = [] } = useTransmissionList();

  const selectedCategoryId = filters.category?.id;
  const subcategoriesData =
    useSubcategoryByCategoryOrder(
      selectedCategoryId ? { id: selectedCategoryId } : skipToken
    ).data?.data || [];

  const selectedSubCategoryId = filters.subcategory?.id || undefined;
  const brandsBySubcategoryData =
    useBrandBySubcategory(
      selectedSubCategoryId ? { id: selectedSubCategoryId } : skipToken
    ).data?.data || [];
  const brandsByCategoryData =
    useBrandByCategoryOrder(
      selectedCategoryId
        ? { Pageno: 1, Pagesize: 30, CategoryId: selectedCategoryId }
        : skipToken
    ).data?.data || [];

  const brandsData = selectedSubCategoryId
    ? brandsBySubcategoryData
    : brandsByCategoryData;

  useEffect(() => {
    let mounted = true;
    if (!initialParseRef.current) {
      const params = new URLSearchParams(window.location.search);
      const minPrice = Number(params.get("minPrice") || 0);
      const maxPrice = Number(params.get("maxPrice") || 100000000);

      // capture which params were actually present in the URL
      const present = new Set<string>();
      if (params.has("category")) present.add("category");
      if (params.has("subcategory")) present.add("subcategory");
      if (params.has("brand")) present.add("brand");
      if (params.has("fuel")) present.add("fuel");
      if (params.has("transmission")) present.add("transmission");
      initialParamsRef.current = present;

      const categoryParam = params.get("category");
      const subcategoryParam = params.get("subcategory");
      const brandParam = params.get("brand");
      const fuelParam = params.get("fuel");
      const transmissionParam = params.get("transmission");

      setFilters({
        category: categoryParam
          ? { id: 0, name: categoryParam.trim() }
          : undefined,
        subcategory: subcategoryParam
          ? { id: 0, name: subcategoryParam.trim() }
          : undefined,
        brand: brandParam ? { id: 0, name: brandParam.trim() } : undefined,
        fuel: fuelParam ? { id: 0, name: fuelParam.trim() } : undefined,
        transmission: transmissionParam
          ? { id: 0, name: transmissionParam.trim() }
          : undefined,
        price: [minPrice, maxPrice],
      });

      setPriceDraft([minPrice, maxPrice]);
      setHydrated(true);
      setResolved(false);

      initialParseRef.current = true;
      parseTimestampRef.current = Date.now();
    }

    if (!hydrated) return;

    const matchItem = (
      data: any[] = [],
      prevItem?: { id: number; name: string }
    ) =>
      prevItem?.id === 0
        ? data.find(
            (d) => normalizeName(d.name) === normalizeName(prevItem.name)
          )
        : prevItem;

    const updated: Filters = {
      category: matchItem(categoriesData, filters.category) || filters.category,
      subcategory:
        matchItem(subcategoriesData, filters.subcategory) ||
        filters.subcategory,
      brand: matchItem(brandsData, filters.brand) || filters.brand,
      fuel: matchItem(fuelTypesData, filters.fuel) || filters.fuel,
      transmission:
        matchItem(transmissions, filters.transmission) || filters.transmission,
      price: filters.price,
    };

    const changed =
      updated.category !== filters.category ||
      updated.subcategory !== filters.subcategory ||
      updated.brand !== filters.brand ||
      updated.fuel !== filters.fuel ||
      updated.transmission !== filters.transmission;

    if (changed && mounted) {
      setFilters(updated);
    }

    const keysWaiting = initialParamsRef.current;
    const stillPlaceholder =
      (keysWaiting.has("category") && updated.category?.id === 0) ||
      (keysWaiting.has("subcategory") && updated.subcategory?.id === 0) ||
      (keysWaiting.has("brand") && updated.brand?.id === 0) ||
      (keysWaiting.has("fuel") && updated.fuel?.id === 0) ||
      (keysWaiting.has("transmission") && updated.transmission?.id === 0);

    const TIMEOUT_MS = 2500; // adjust if you want longer wait
    const waitedTooLong =
      parseTimestampRef.current !== null &&
      Date.now() - parseTimestampRef.current > TIMEOUT_MS;

    if (!stillPlaceholder) {
      if (mounted) setResolved(true);
    } else if (waitedTooLong) {
      if (mounted) setResolved(true);
    } else {
      if (mounted) setResolved(false);
    }

    return () => {
      mounted = false;
    };
    // deps: re-run when data arrays or filters/hydration change
  }, [
    hydrated,
    filters,
    categoriesData,
    subcategoriesData,
    brandsData,
    fuelTypesData,
    transmissions,
  ]);

  useEffect(() => {
    if (!hydrated) return;

    const params = new URLSearchParams();

    if (filters.category) params.set("category", filters.category.name);
    else params.delete("category");

    if (filters.subcategory)
      params.set("subcategory", filters.subcategory.name);
    else params.delete("subcategory");

    if (filters.brand) params.set("brand", filters.brand.name);
    else params.delete("brand");

    if (filters.fuel) params.set("fuel", filters.fuel.name);
    else params.delete("fuel");

    if (filters.transmission)
      params.set("transmission", filters.transmission.name);
    else params.delete("transmission");

    if (filters.price[0] !== 0) {
      params.set("minPrice", filters.price[0].toString());
    } else {
      params.delete("minPrice");
    }

    if (filters.price[1] !== 100000000) {
      params.set("maxPrice", filters.price[1].toString());
    } else {
      params.delete("maxPrice");
    }

    const queryString = params.toString();
    const newUrl = queryString
      ? `${window.location.pathname}?${queryString}`
      : `${window.location.pathname}`;
    router.replace(newUrl);
  }, [filters, hydrated, router]);

  const [fetchCardsTrigger] = useLazyWebModelFilter();

  const fetchCards = async (pageNo: number, filtersObj: Filters) => {
    if (pageNo !== 1 && pageNo > totalPages) return;
    if (requestInFlight.current && pageNo !== 1) return;

    const body: any = {
      PageSize: 12,
      PageNo: pageNo,
      CategoryId:
        filtersObj.category?.id && filtersObj.category.id > 0
          ? filtersObj.category.id
          : undefined,
      SubcategoryId: filtersObj.subcategory?.id,
      BrandId: filtersObj.brand?.id,
      FuelType: filtersObj.fuel?.id,
      TransmissionId: filtersObj.transmission?.id,
      IsElectric: isElectric ? true : false,
    };
    if (filtersObj.price[0] !== 0 || filtersObj.price[1] !== 100000000) {
      body.MinPrice = filtersObj.price[0];
      body.MaxPrice = filtersObj.price[1];
    }

    try {
      requestInFlight.current = true;
      if (pageNo === 1) {
        setInitialLoading(true);
        setCards([]);
      } else {
        setLoadingMore(true);
      }

      const response = await fetchCardsTrigger(body).unwrap();
      const incoming: WebModelFilterItem[] = response.data || [];
      const totalRecs = response.totalRecords;
      // if backend returns totalpages = 0, coerce to at least 1 for safer pagination checks
      const resolvedTotal = response.totalpages ?? 1;
      setTotalPages(resolvedTotal || 1);
      setTotalRecords(totalRecs || 0);

      setCards((prev) => {
        if (pageNo === 1) return incoming;
        return [...prev, ...incoming];
      });
    } catch (err) {
      console.error("fetchCards error:", err);
    } finally {
      requestInFlight.current = false;
      setInitialLoading(false);
      setLoadingMore(false);
    }
  };

  const fetchTopSelling = async (filtersObj: Filters) => {
    try {
      const body: any = {
        PageNo: 1,
        PageSize: 12,
        IsTopSelling: true,
        // do NOT default to 11 — send undefined when no category selected
        CategoryId:
          filtersObj.category?.id && filtersObj.category.id > 0
            ? filtersObj.category.id
            : undefined,
        SubcategoryId: filtersObj.subcategory?.id,
        BrandId: filtersObj.brand?.id,
        FuelType: filtersObj.fuel?.id,
        TransmissionId: filtersObj.transmission?.id,
        IsElectric: isElectric ? true : false,
      };
      if (filtersObj.price[0] !== 0 || filtersObj.price[1] !== 100000000) {
        body.MinPrice = filtersObj.price[0];
        body.MaxPrice = filtersObj.price[1];
      }
      const response = await fetchCardsTrigger(body).unwrap();
      setTopSelling(response.data || []);
    } catch (err) {
      console.error("fetchTopSelling error:", err);
    }
  };

  useEffect(() => {
    if (!hydrated || !resolved) return;
    setPage(1);
    setTotalPages(1);
    fetchTopSelling(filters);
    fetchCards(1, filters);

    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [filters, hydrated, resolved, isElectric]);

  const fetchNextPage = async () => {
    if (loadingMore) return;
    const next = page + 1;
    if (next > totalPages) return;
    await fetchCards(next, filters);
    setPage((p) => Math.max(p, next));
  };

  function mergeUniqueById(arr1: any[], arr2: any[]) {
    const combined = [...arr1, ...arr2];
    const unique = Array.from(
      new Map(combined.map((item) => [item.id, item])).values()
    );
    return unique;
  }

  const mergedCars = useMemo(
    () => mergeUniqueById(topSelling, cards),
    [topSelling, cards]
  );

  const hasMore = page < totalPages;

  const clearAll = () => {
    setFilters({
      category: undefined,
      subcategory: undefined,
      brand: undefined,
      fuel: undefined,
      transmission: undefined,
      price: [0, 100000000],
    });
    setPriceDraft([0, 100000000]);
    initialParamsRef.current.clear();
    setResolved(true);

    setPage(1);
    setTotalPages(1);

    if (hydrated) {
      fetchTopSelling({
        category: undefined,
        subcategory: undefined,
        brand: undefined,
        fuel: undefined,
        transmission: undefined,
        price: [0, 100000000],
      });
      fetchCards(1, {
        category: undefined,
        subcategory: undefined,
        brand: undefined,
        fuel: undefined,
        transmission: undefined,
        price: [0, 100000000],
      });
    }
  };

  const handleSliderRelease = () =>
    setFilters((prev) => ({ ...prev, price: priceDraft }));

  return {
    isElectric,
    filters,
    setFilters,
    priceDraft,
    setPriceDraft,
    categoriesData,
    subcategoriesData,
    brandsData,
    fuelTypesData,
    transmissions,
    cards,
    topSelling,
    mergedCars,
    initialLoading,
    loadingMore,
    totalRecords,
    clearAll,
    handleSliderRelease,
    fetchNextPage,
    hasMore,
  };
};
