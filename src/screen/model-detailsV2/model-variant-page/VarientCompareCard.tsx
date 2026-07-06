import Link from "next/link";
import React from "react";
import type { VariantType } from "./types/Variants";

type Props = {
  data: VariantType;
  isSticky?: boolean;
  isSelected?: boolean;
  onSelect?: () => void;
};

const VariantCompareCard = ({
  data,
  isSticky,
  isSelected = false,
  onSelect,
}: Props) => {
  return (
    <section className="flex">
      <div
        className={`flex-shrink-0 w-full min-w-[240px] sm:min-w-[340px] p-[16px_12px] md:p-[24px_20px] border border-[#E1E8ED] rounded-lg md:rounded-xl flex flex-col gap-3 md:gap-4 relative bg-white h-fit
        ${isSticky ? "sticky left-0 z-40 bg-white " : ""}`}
      >
        <div className="flex max-sm:flex-col gap-1 justify-between sm:items-center">
          <h3 className="text-lg sm:text-xl xl:text-2xl font-semibold">
            {data.name}
          </h3>

          <div className="flex items-center gap-2 cursor-pointer">
            <p className="text-xs text-[#43474E] font-medium">
              Select to Compare
            </p>

            {/*  FIXED CHECKBOX */}
            <input
              onClick={onSelect}
              type="checkbox"
              checked={isSelected}
              onChange={onSelect}
              readOnly={!onSelect}
              className="w-4 h-4 sm:w-5 sm:h-5"
            />
          </div>
        </div>

        <div className="border-y border-[#E1E8ED] py-3 md:py-4">
          <ul className="flex items-center justify-between">
            <li className="text-sm sm:text-base font-medium leading-[150%] block">
              <span className="text-xs font-medium text-[#828C97] pb-1 block">
                Fuel
              </span>
              {data.fuel}
            </li>

            <li className="text-sm sm:text-base font-medium leading-[150%] block">
              <span className="text-xs font-medium text-[#828C97] pb-1 block">
                Transmission
              </span>
              {data.transmission}
            </li>
          </ul>
        </div>

        <div className="flex max-sm:flex-col justify-between sm:items-center gap-1">
          <div>
            <span className="text-[#6C6354] text-sm">Ex Showroom Price</span>
            <h4 className="text-lg md:text-xl text-primary font-bold leading-[18px]">
              {data.price}
            </h4>
          </div>

          <Link href="#" className="underline text-xs cursor-pointer">
            EMI starts @ {data.emi} /mo
          </Link>
        </div>
        <button
          disabled={data.isCurrent}
          className={`w-full py-2 sm:py-[10px] text-center  rounded-lg text-sm sm:text-base mt-4 ${
            data.isCurrent
              ? "text-[#6C6354] opacity-50 cursor-not-allowed border border-[#E1E8ED]"
              : "text-white bg-primary border border-primary hover:text-primary hover:bg-transparent transition-all duration-300 cursor-pointer"
          }`}
        >
          {data.isCurrent ? "Currently Viewing" : "Get On-road Price"}
        </button>
      </div>
    </section>
  );
};

export default VariantCompareCard;
