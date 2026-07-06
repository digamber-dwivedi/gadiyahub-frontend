import React from "react";
import { texts } from "@/shared/ui-texts/texts";
import { UsedFilterHeaderProps } from "@/types";
import { IoFilterSharp } from "react-icons/io5";

const UsedFilterHeader: React.FC<UsedFilterHeaderProps> = ({
  onFilterClick,
}) => {
  const { usedFilter } = texts;

  return (
    <div className="px-3 xl:py-6 md:py-4 py-2">
      <div className="flex justify-between items-center z-20">
        <h1 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-gray-800 leading-tight">
          {usedFilter.usedCars}
        </h1>
        <button
          onClick={onFilterClick}
          className="btn btn-sm btn-primary xl:hidden"
        >
          {usedFilter.filters}
          <IoFilterSharp size={18} />
        </button>
      </div>
      <p className="text-sm text-gray-500 mt-3 max-w-3xl max-sm:hidden ">
        {usedFilter.paragraph}
      </p>
    </div>
  );
};

export default UsedFilterHeader;
