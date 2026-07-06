import React from "react";
import { RxCross2 } from "react-icons/rx";
import FiltersSidebar from "./FiltersSidebar";
import { FiltersSidebarProps } from "../type";

const FilterPanel = ({
  isOpen,
  initialLoading,
  onClose,
  isElectric,
  filters,
  setFilters,
  priceDraft,
  setPriceDraft,
  categories,
  subcategories,
  brands,
  clearAll,
  handleSliderRelease,
  fuels,
  transmissions,
}: FiltersSidebarProps & {
  priceDraft: [number, number];
  setPriceDraft: React.Dispatch<React.SetStateAction<[number, number]>>;
  handleSliderRelease: () => void;
  initialLoading: boolean;
  isOpen: boolean;
  onClose: () => void;
}) => (
  <>
    {isOpen && (
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/30 z-50 xl:hidden "
      />
    )}

    <div
      className={`fixed top-0 right-0 h-full max-xl:z-50 bg-gray-50 transition-transform duration-300 ease-in-out sm:w-100  w-75 ${
        isOpen ? "translate-x-0" : "translate-x-120"
      } xl:sticky xl:translate-x-0 xl:w-1/4`}
    >
      {/* Mobile close / spinner area */}
      <div className="xl:hidden flex justify-end absolute -left-10 top-3">
        {initialLoading ? (
          <div className="w-9 h-9 rounded-full bg-white border border-primary flex items-center justify-center">
            <div className="w-4 h-4 rounded-full animate-pulse bg-primary/70" />
          </div>
        ) : (
          <button
            onClick={onClose}
            className="btn bg-white border border-primary text-black btn-sm"
          >
            <RxCross2 />
          </button>
        )}
      </div>

      <FiltersSidebar
        isElectric={isElectric}
        filters={filters}
        setFilters={setFilters}
        priceDraft={priceDraft}
        setPriceDraft={setPriceDraft}
        categories={categories}
        subcategories={subcategories}
        brands={brands}
        clearAll={clearAll}
        handleSliderRelease={handleSliderRelease}
        fuels={fuels}
        transmissions={transmissions}
        initialLoading={initialLoading}
      />
    </div>
  </>
);

export default FilterPanel;
