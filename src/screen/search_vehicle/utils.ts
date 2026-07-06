"use client";

import { useEffect, useRef, useState, useMemo } from "react";
import { usePathname } from "next/navigation";
import { webModelApi } from "@/api-client/new-vehicle";

const PAGE_SIZE = 20;

export function useVehicleSearch(searchText: string) {
  const pathname = usePathname();

  const [pageNo, setPageNo] = useState(1);
  const [vehicles, setVehicles] = useState<any[]>([]);
  const [isNextLoading, setIsNextLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [observerEnabled, setObserverEnabled] = useState(false);

  const loaderRef = useRef<HTMLDivElement | null>(null);
  const loadingPage = useRef(false);

  const isElectric = useMemo(() => {
    return pathname.includes("/electric");
  }, [pathname]);
  const { data, isFetching, isError } = webModelApi.search({
    pageno: pageNo,
    pagesize: PAGE_SIZE,
    searchText: searchText.trim(),
    isElectric,
  });

  useEffect(() => {
    if (!searchText.trim()) return;
    setPageNo(1);
    setVehicles([]);
    setHasMore(true);
    setObserverEnabled(false);
    loadingPage.current = false;
  }, [searchText, isElectric]);

  useEffect(() => {
    if (!Array.isArray(data?.data)) return;

    setVehicles((prev) => {
      const merged = pageNo === 1 ? data.data : [...prev, ...data.data];
      return Array.from(new Map(merged.map((v) => [v.id, v])).values());
    });

    if (data?.totalPages) {
      setHasMore(pageNo < data.totalPages);
    } else {
      setHasMore(data.data.length >= PAGE_SIZE);
    }

    if (pageNo === 1) {
      setObserverEnabled(true);
    }

    setIsNextLoading(false);
    loadingPage.current = false;
  }, [data, pageNo]);

  useEffect(() => {
    if (!loaderRef.current || !observerEnabled) return;

    const observer = new IntersectionObserver((entries) => {
      if (
        entries[0].isIntersecting &&
        !isFetching &&
        !isNextLoading &&
        hasMore &&
        !loadingPage.current
      ) {
        loadingPage.current = true;
        setIsNextLoading(true);
        setPageNo((prev) => prev + 1);
      }
    });

    observer.observe(loaderRef.current);

    return () => observer.disconnect();
  }, [observerEnabled, isFetching, isNextLoading, hasMore]);

  return {
    vehicles,
    isFetching,
    isError,
    isNextLoading,
    hasMore,
    loaderRef,
    pageNo,
    isElectric,
  };
}
