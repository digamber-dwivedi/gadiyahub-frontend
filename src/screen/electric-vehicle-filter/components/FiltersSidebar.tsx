import { useState } from "react";
import RangeSlider from "react-range-slider-input";
import "react-range-slider-input/dist/style.css";
import { FiltersSideProps, ObjectFilterKeys } from "../type";
import FilterDropdown from "@/components/comman/FilterDropdown";

const FiltersSidebar = ({
  filters,
  setFilters,
  priceDraft,
  setPriceDraft,
  categories,
  subcategories,
  brands,
  clearAll,
  handleSliderRelease,
}: FiltersSideProps & {
  priceDraft: [number, number];
  setPriceDraft: React.Dispatch<React.SetStateAction<[number, number]>>;
  handleSliderRelease: () => void;
}) => {
  const [openDropdown, setOpenDropdown] = useState("Category");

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

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="relative bg-white rounded-xl shadow-sm border border-primary overflow-hidden">
        <div className="bg-primary px-4 py-2 flex items-center justify-between relative z-10">
          <h2 className="text-white font-bold uppercase text-md tracking-wider">
            Filters
          </h2>
          <button
            onClick={clearAll}
            className="text-white text-sm bg-red-600 hover:bg-red-700 rounded px-3 py-1 transition"
          >
            Clear All
          </button>
        </div>
      </div>

      {/* Category */}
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

      {/* Subcategory */}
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

      {/* Price Range */}
      <div className="bg-white rounded-xl shadow-sm border border-primary/20 p-4">
        <label className="block mb-2 font-semibold text-sm">Price Range</label>
        <div onMouseUp={handleSliderRelease} onTouchEnd={handleSliderRelease}>
          <RangeSlider
            min={0}
            max={100000000}
            step={10000}
            value={priceDraft}
            onInput={(value: [number, number]) => setPriceDraft(value)}
          />
        </div>
        <div className="flex justify-between text-sm mt-2">
          <span>₹{formatPrice(priceDraft[0])}</span>
          <span>₹{formatPrice(priceDraft[1])}</span>
        </div>
      </div>
    </div>
  );
};

export default FiltersSidebar;
