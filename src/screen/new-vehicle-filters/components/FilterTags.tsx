"use client";
import React from "react";
import { Filters } from "../type";
import { IoClose } from "react-icons/io5";

type FilterTagsProps = {
  filters: Filters;
  removeFilter: (key: keyof Filters) => void;
  anyFilterActive: boolean;
  clearAll: () => void;
};

export default function FilterTags({
  filters,
  removeFilter,
  anyFilterActive,
  clearAll,
}: FilterTagsProps) {
  const priceIsDefault =
    filters.price?.[0] === 0 && filters.price?.[1] === 100000000;

  const BadgeButton = ({
    label,
    onClick,
  }: {
    label: string;
    onClick: () => void;
  }) => (
    <button
      onClick={onClick}
      type="button"
      aria-label={`Remove filter ${label}`}
      className={`flex items-center gap-2 flex-shrink-0 whitespace-nowrap px-2 py-1.5 rounded-md text-xs font-semibold shadow-sm transform transition-transform duration-150 ease-in-out focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-primary/40 
        bg-white text-primary border border-primary/20
      `}
    >
      <span className="leading-none">{label}</span>
      <IoClose size={14} />
    </button>
  );

  return (
    <div className="relative  w-full mt-2">
      {/* Horizontal scroll area */}
      <div
        role="list"
        className="flex gap-2 items-center overflow-x-auto overflow-y-hidden no-scrollbar "
        style={{ WebkitOverflowScrolling: "touch" }}
      >
        {filters.category && (
          <BadgeButton
            label={filters.category.name}
            onClick={() => removeFilter("category")}
          />
        )}

        {filters.subcategory && (
          <BadgeButton
            label={filters.subcategory.name}
            onClick={() => removeFilter("subcategory")}
          />
        )}

        {filters.brand && (
          <BadgeButton
            label={filters.brand.name}
            onClick={() => removeFilter("brand")}
          />
        )}

        {filters.fuel && (
          <BadgeButton
            label={filters.fuel.name}
            onClick={() => removeFilter("fuel")}
          />
        )}

        {filters.transmission && (
          <BadgeButton
            label={filters.transmission.name}
            onClick={() => removeFilter("transmission")}
          />
        )}

        {!priceIsDefault && (
          <BadgeButton
            label={`₹${filters.price?.[0].toLocaleString()} - ₹${filters.price?.[1].toLocaleString()}`}
            onClick={() => removeFilter("price")}
          />
        )}

        {anyFilterActive && (
          <button
            onClick={clearAll}
            type="button"
            className="flex items-center gap-2 flex-shrink-0 whitespace-nowrap px-2 py-1.5 rounded-md text-xs font-semibold  leading-none  bg-red-50 text-red-700 border border-red-100 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-200"
          >
            Clear filters <IoClose size={14} />
          </button>
        )}
      </div>
    </div>
  );
}
