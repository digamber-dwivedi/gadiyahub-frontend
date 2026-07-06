import React, { useState } from "react";
import { RxCross2 } from "react-icons/rx";
import RangeSlider from "react-range-slider-input";
import "react-range-slider-input/dist/style.css";
import { FiltersSidebarProps, ObjectFilterKeys } from "../type";
import FilterDropdown from "@/components/comman/FilterDropdown";

type Props = FiltersSidebarProps & {
  priceDraft: [number, number];
  setPriceDraft: React.Dispatch<React.SetStateAction<[number, number]>>;
  handleSliderRelease: () => void;
};

const PRICE_MAX = 100000000;

const FiltersSidebar = ({
  filters,
  isElectric,
  setFilters,
  priceDraft,
  setPriceDraft,
  categories,
  subcategories,
  brands,
  fuels,
  transmissions,
  clearAll,
  handleSliderRelease,
  initialLoading,
}: Props) => {
  const [openDropdown, setOpenDropdown] = useState("Category");
  const isFourWheeler = filters.category?.name?.toLowerCase() === "cars";

  const clearFilter = (key: ObjectFilterKeys) => {
    setFilters((prev) => {
      switch (key) {
        case "category":
          return {
            ...prev,
            category: undefined,
            subcategory: undefined,
            brand: undefined,
          };
        case "subcategory":
          return { ...prev, subcategory: undefined, brand: undefined };
        default:
          return { ...prev, [key]: undefined };
      }
    });
  };

  const formatPrice = (value: number) => value.toLocaleString("en-IN");

  const activeFiltersCount = [
    filters.category ? 1 : 0,
    filters.subcategory ? 1 : 0,
    filters.brand ? 1 : 0,
    filters.fuel ? 1 : 0,
    filters.transmission ? 1 : 0,
    priceDraft[0] > 0 ? 1 : 0,
    priceDraft[1] < PRICE_MAX ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  const anyFilterActive = activeFiltersCount > 0;

  // --- REAL UI (when not loading) ---
  return (
    <div className="space-y-4 h-[100vh] overflow-auto px-2 py-3 no-scrollbar">
      {/* Header */}
      <div className=" bg-white rounded-xl shadow-sm border-2 border-primary overflow-hidden">
        <div className="px-4 py-3 flex items-center justify-between gap-3  z-10">
          <h2 className="text-primary font-extrabold uppercase text-sm tracking-widest">
            Filters
          </h2>

          {/* Improved Clear All: only show when any filter is active */}
          <div className="ml-auto flex items-center gap-2">
            {/* subtle reset hint when no filters active (accessible but not visually distracting) */}
            {anyFilterActive && (
              <button
                className="text-sm font-bold text-red-700 italic mr-1 cursor-pointer hover:underline"
                onClick={clearAll}
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Category */}
      <div className="">
        <FilterDropdown
          name="Category"
          items={categories}
          selected={filters.category}
          open={openDropdown === "Category"}
          onToggle={() =>
            setOpenDropdown(openDropdown === "Category" ? "" : "Category")
          }
          onSelect={(item) =>
            setFilters((prev) => {
              if (prev.category?.id === item.id) return prev;
              return {
                ...prev,
                category: item,
                subcategory: undefined,
                brand: undefined,
              };
            })
          }
          onClear={() => clearFilter("category")}
        />
        <FilterDropdown
          name="Subcategory"
          items={filters.category ? subcategories : []}
          selected={filters.subcategory}
          dependency={
            !filters.category
              ? "🔒 Please select a category to unlock subcategories"
              : undefined
          }
          open={openDropdown === "Subcategory"}
          onToggle={() =>
            setOpenDropdown(openDropdown === "Subcategory" ? "" : "Subcategory")
          }
          onSelect={(item) =>
            setFilters((prev) => {
              if (prev.subcategory?.id === item.id) return prev;
              return { ...prev, subcategory: item, brand: undefined };
            })
          }
          onClear={() => clearFilter("subcategory")}
        />
        {/* Brand */}
        <FilterDropdown
          name="Brand"
          items={filters.category ? brands : []}
          selected={filters.brand}
          dependency={
            !filters.category
              ? "🔒 Please select a category to unlock brands"
              : undefined
          }
          open={openDropdown === "Brand"}
          onToggle={() =>
            setOpenDropdown(openDropdown === "Brand" ? "" : "Brand")
          }
          onSelect={(item) =>
            setFilters((prev) => {
              if (prev.brand?.id === item.id) return prev;
              return { ...prev, brand: item };
            })
          }
          onClear={() => clearFilter("brand")}
        />
        {/* Fuel */}
        {!isElectric && (
          <FilterDropdown
            name="Fuel"
            items={fuels}
            selected={filters.fuel}
            open={openDropdown === "Fuel"}
            onToggle={() =>
              setOpenDropdown(openDropdown === "Fuel" ? "" : "Fuel")
            }
            onSelect={(item) =>
              setFilters((prev) => {
                if (prev.fuel?.id === item.id) return prev;
                return { ...prev, fuel: item };
              })
            }
            onClear={() => clearFilter("fuel")}
          />
        )}
        {/* Transmission */}
        {isFourWheeler && (
          <FilterDropdown
            name="Transmission"
            items={transmissions}
            selected={filters.transmission}
            open={openDropdown === "Transmission"}
            onToggle={() =>
              setOpenDropdown(
                openDropdown === "Transmission" ? "" : "Transmission"
              )
            }
            onSelect={(item) =>
              setFilters((prev) => {
                if (prev.transmission?.id === item.id) return prev;
                return { ...prev, transmission: item };
              })
            }
            onClear={() => clearFilter("transmission")}
          />
        )}
        {/* Price Range */}
        <div className="bg-white rounded-xl shadow-sm border border-primary/20 p-4">
          <label className="block mb-2 font-semibold text-sm">
            Price Range
          </label>

          <RangeSlider
            min={0}
            max={PRICE_MAX}
            step={10000}
            value={priceDraft}
            onInput={(value: [number, number]) => setPriceDraft(value)}
            onThumbDragEnd={handleSliderRelease}
          />

          <div className="flex justify-between text-sm mt-2">
            <span>₹{formatPrice(priceDraft[0])}</span>
            <span>₹{formatPrice(priceDraft[1])}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FiltersSidebar;
