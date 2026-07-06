"use client";

import { RangeFilter } from "@/components/comman";
import { clearDependentFilters } from "@/shared/utils/newFilter";
import { useState, useEffect } from "react";
import { RiAddFill, RiSubtractLine } from "react-icons/ri";
import { useRouter, usePathname, useSearchParams } from "next/navigation";

interface FilterItem {
  label: string;
  options: string[];
}

interface FilterSidebarProps {
  filters: FilterItem[];
  onSelectionChange?: (selected: Record<string, string[]>) => void;
  priceRangeLimits: [number, number];
  kmRangeLimits: [number, number];
  yearRangeLimits: [number, number];
  isNewVehicle?: boolean;
  defaultSelected?: Record<string, string[]>;
}

const FilterSidebar = ({
  filters,
  onSelectionChange,
  priceRangeLimits,
  kmRangeLimits,
  yearRangeLimits,
  isNewVehicle = false,
  defaultSelected,
}: FilterSidebarProps) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [selected, setSelected] = useState<Record<string, Set<string>>>({});
  const [priceRange, setPriceRange] =
    useState<[number, number]>(priceRangeLimits);
  const [kmRange, setKmRange] = useState<[number, number]>(kmRangeLimits);
  const [yearRange, setYearRange] = useState<[number, number]>(yearRangeLimits);
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  useEffect(() => setPriceRange(priceRangeLimits), [priceRangeLimits]);
  useEffect(() => setKmRange(kmRangeLimits), [kmRangeLimits]);
  useEffect(() => setYearRange(yearRangeLimits), [yearRangeLimits]);

  // ✅ Sync defaultSelected from URL on mount
  useEffect(() => {
    if (defaultSelected) {
      const map: Record<string, Set<string>> = {};
      for (const key in defaultSelected) {
        map[key] = new Set(defaultSelected[key]);
      }
      setSelected(map);

      setPriceRange([
        Number(defaultSelected.minPrice?.[0]) || priceRangeLimits[0],
        Number(defaultSelected.maxPrice?.[0]) || priceRangeLimits[1],
      ]);

      setKmRange([
        Number(defaultSelected.minOdometer?.[0]) || kmRangeLimits[0],
        Number(defaultSelected.maxOdometer?.[0]) || kmRangeLimits[1],
      ]);

      setYearRange([
        Number(defaultSelected.minManufactureYear?.[0]) || yearRangeLimits[0],
        Number(defaultSelected.maxManufactureYear?.[0]) || yearRangeLimits[1],
      ]);
    }
  }, [defaultSelected]);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const anySelected = () => {
    return (
      Object.values(selected).some((set) => set.size > 0) ||
      priceRange[0] !== priceRangeLimits[0] ||
      priceRange[1] !== priceRangeLimits[1] ||
      (!isNewVehicle &&
        (kmRange[0] !== kmRangeLimits[0] ||
          kmRange[1] !== kmRangeLimits[1] ||
          yearRange[0] !== yearRangeLimits[0] ||
          yearRange[1] !== yearRangeLimits[1]))
    );
  };

  const clearAll = () => {
    setSelected({});
    setPriceRange(priceRangeLimits);
    setKmRange(kmRangeLimits);
    setYearRange(yearRangeLimits);
    onSelectionChange?.({});
    router.replace(pathname, { scroll: false });
  };

  const clearFilter = (filterLabel: string) => {
    setSelected((prev) => {
      const newSelected = { ...prev };
      delete newSelected[filterLabel];
      triggerParentUpdate(newSelected, priceRange, kmRange, yearRange);
      const params = new URLSearchParams(searchParams.toString());
      params.delete(filterLabel);
      const newUrl = params.toString()
        ? `${pathname}?${params.toString()}`
        : pathname;
      router.replace(newUrl, { scroll: false });
      return newSelected;
    });
  };

  const triggerParentUpdate = (
    selectedSet: Record<string, Set<string>>,
    priceRange: [number, number],
    kmRange: [number, number],
    yearRange: [number, number]
  ) => {
    const selectedForParent: Record<string, string[]> = {};
    Object.entries(selectedSet).forEach(([key, val]) => {
      selectedForParent[key] = Array.from(val);
    });

    if (
      priceRange[0] !== priceRangeLimits[0] ||
      priceRange[1] !== priceRangeLimits[1]
    ) {
      selectedForParent["minPrice"] = [priceRange[0].toString()];
      selectedForParent["maxPrice"] = [priceRange[1].toString()];
    }

    if (!isNewVehicle) {
      if (kmRange[0] !== kmRangeLimits[0] || kmRange[1] !== kmRangeLimits[1]) {
        selectedForParent["minOdometer"] = [kmRange[0].toString()];
        selectedForParent["maxOdometer"] = [kmRange[1].toString()];
      }
      if (
        yearRange[0] !== yearRangeLimits[0] ||
        yearRange[1] !== yearRangeLimits[1]
      ) {
        selectedForParent["minManufactureYear"] = [yearRange[0].toString()];
        selectedForParent["maxManufactureYear"] = [yearRange[1].toString()];
      }
    }

    onSelectionChange?.(selectedForParent);
  };

  const handleChange = (filterLabel: string, option: string) => {
    setSelected((prev) => {
      const newSet = new Set<string>();
      newSet.add(option);
      const cleared = clearDependentFilters(prev, filterLabel);
      const newSelected = { ...cleared, [filterLabel]: newSet };
      triggerParentUpdate(newSelected, priceRange, kmRange, yearRange);
      return newSelected;
    });
  };

  const handlePriceChange = ([min, max]: [number, number]) => {
    setPriceRange([min, max]);
    triggerParentUpdate(selected, [min, max], kmRange, yearRange);
  };

  const handleKmChange = ([min, max]: [number, number]) => {
    setKmRange([min, max]);
    triggerParentUpdate(selected, priceRange, [min, max], yearRange);
  };

  const handleYearChange = ([min, max]: [number, number]) => {
    setYearRange([min, max]);
    triggerParentUpdate(selected, priceRange, kmRange, [min, max]);
  };

  const isAnySelected = (label: string) => {
    return selected[label] && selected[label].size > 0;
  };

  const rangeBoxClass =
    "bg-white rounded-xl shadow-sm overflow-hidden border border-primary/20 transition-all p-4";

  return (
    <aside className="w-full h-screen xl:w-full bg-gray-50 sm:p-4 p-2 overflow-y-auto no-scrollbar">
      {/* Header */}
      <div className="relative bg-white rounded-xl shadow-sm border border-primary overflow-hidden mb-4">
        <div className="bg-primary px-4 py-2 flex items-center justify-between relative z-10">
          <div className="flex items-center">
            <svg
              className="w-5 h-5 text-white mr-2"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L15 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 019 21v-7.586L3.293 6.707A1 1 0 013 6V4z"
              />
            </svg>
            <h2 className="text-white text-md font-bold uppercase tracking-wider">
              Search by Filters
            </h2>
          </div>
          {anySelected() && (
            <button
              onClick={clearAll}
              className="text-white text-sm bg-red-600 hover:bg-red-700 rounded px-3 py-1 transition"
            >
              Clear All
            </button>
          )}
        </div>
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-800 to-blue-500 opacity-10 z-0" />
      </div>

      {/* Dropdown Filters */}
      <div className="mt-4 space-y-3">
        {filters.map((filter, index) => {
          const selectedForThis = isAnySelected(filter.label);
          return (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm overflow-hidden border border-primary/20 transition-all"
            >
              <button
                onClick={() => toggle(index)}
                className={`w-full flex items-center justify-between px-4 py-4 text-sm font-semibold text-[#0d1f8a] ${
                  openIndex === index || selectedForThis
                    ? "border-b-4 border-blue-600"
                    : ""
                }`}
              >
                <span>{filter.label}</span>
                {openIndex === index ? (
                  <RiSubtractLine size={20} />
                ) : (
                  <RiAddFill size={20} />
                )}
              </button>

              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  openIndex === index
                    ? "grid-rows-[1fr] py-2 px-4"
                    : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden text-gray-700 text-sm space-y-2">
                  {selectedForThis && (
                    <div className="flex justify-end mb-2">
                      <button
                        onClick={() => clearFilter(filter.label)}
                        className="text-red-600 hover:text-red-800 text-xs font-semibold"
                      >
                        Clear
                      </button>
                    </div>
                  )}
                  {filter.options.map((option, optIdx) => {
                    const isSelected = selected[filter.label]?.has(option);
                    return (
                      <label
                        key={optIdx}
                        className={`flex justify-between items-center py-2 cursor-pointer transition-all border-b border-gray-300 ${
                          isSelected ? "bg-blue-50 text-blue-800" : ""
                        }`}
                      >
                        <span className="text-sm">{option}</span>
                        <input
                          type="checkbox"
                          className="form-checkbox h-4 w-4 text-blue-600"
                          checked={!!isSelected}
                          onChange={() => handleChange(filter.label, option)}
                        />
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}

        {/* Range Filters */}
        <div className={rangeBoxClass}>
          <RangeFilter
            label="Price"
            minValue={priceRangeLimits[0]}
            maxValue={priceRangeLimits[1]}
            value={priceRange}
            onChange={handlePriceChange}
          />
        </div>

        {!isNewVehicle && (
          <>
            <div className={rangeBoxClass}>
              <RangeFilter
                label="KM Driven"
                minValue={kmRangeLimits[0]}
                maxValue={kmRangeLimits[1]}
                value={kmRange}
                onChange={handleKmChange}
              />
            </div>
            <div className={rangeBoxClass}>
              <RangeFilter
                label="Year"
                minValue={yearRangeLimits[0]}
                maxValue={yearRangeLimits[1]}
                value={yearRange}
                onChange={handleYearChange}
              />
            </div>
          </>
        )}
      </div>
    </aside>
  );
};

export default FilterSidebar;
