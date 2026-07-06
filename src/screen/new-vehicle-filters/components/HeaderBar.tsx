"use client";
import React from "react";
import { IoFilterSharp } from "react-icons/io5";

type HeaderBarProps = {
  isElectric: boolean;
  totalRecords?: number;
  onOpenFilters: () => void;
};

const HeaderBar: React.FC<HeaderBarProps> = ({
  isElectric,
  totalRecords,
  onOpenFilters,
}) => {
  return (
    <>
      <div className="flex justify-between items-center">
        <h1 className="text-md sm:text-xl lg:text-2xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent leading-tight flex items-center gap-2">
          {isElectric
            ? "Go Electric, Go Green"
            : "Find Your Next Dream Vehicle"}
        </h1>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenFilters}
            className="btn sm:btn-sm btn-xs btn-primary xl:hidden flex items-center gap-1"
          >
            Filter <IoFilterSharp size={18} />
          </button>
        </div>
      </div>

      <p className="sm:text-sm text-xs text-gray-600 mt-1 max-w-3xl leading-relaxed">
        {totalRecords !== undefined && (
          <>
            {isElectric ? (
              <>
                Drive the future with{" "}
                <span className="bg-primary/10 text-primary font-semibold  px-2 py-0.5 rounded-sm">
                  {totalRecords.toLocaleString("en-IN")}
                </span>{" "}
                electric options.
              </>
            ) : (
              <>
                Discover{" "}
                <span className="bg-primary/10 text-primary font-semibold px-2 py-0.5 rounded-sm">
                  {totalRecords.toLocaleString("en-IN")}
                </span>{" "}
                vehicles crafted for pure driving pleasure.
              </>
            )}
          </>
        )}
      </p>
    </>
  );
};

export default HeaderBar;
