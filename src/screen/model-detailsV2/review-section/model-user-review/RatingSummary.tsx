import React from "react";
import StarRating from "./StarRating";
import type { ConItem, OverallRating, ProItem } from "./types/ratingTypes";
import { FaRegCircleCheck } from "react-icons/fa6";
import { IoIosCloseCircleOutline } from "react-icons/io";
import WriteReviewbtn from "./common/WriteReviewbtn";

interface RatingSummaryProps {
  productName: string;
  overallRating: OverallRating;
  pros?: ProItem[];
  cons?: ConItem[];
}

const RatingSummary: React.FC<RatingSummaryProps> = ({
  productName,
  overallRating,
  pros = [],
  cons = [],
}) => {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-3 sm:p-5">
      <div className="flex max-sm:flex-col gap-3 sm:items-center justify-between mb-4">
        <h2 className="text-xl md:text-2xl font-semibold leading-[140%]">
          {productName} Rating
        </h2>
        <WriteReviewbtn />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 lg:gap-10 items-start">
        {/* Score */}
        <div className="flex flex-col gap-1 border border-[#E8EEF5] rounded-lg  p-4 sm:p-5">
          <div className="flex flex-col items-center gap-2">
            <h2 className="text-[42px] font-extrabold text-gray-900 leading-none mb-1">
              {overallRating.score}
            </h2>
            <StarRating score={overallRating.score} size="md" />
            <p className="text-xs  sm:text-sm font-medium text-black/80 mt-1 mb-2">
              Based on {overallRating.totalRatings.toLocaleString()} reviews
            </p>
          </div>

          <div className="flex flex-col gap-1">
            {overallRating.breakdown.map((item) => (
              <div key={item.stars} className="flex items-center gap-1.5">
                <span className="text-xs sm:text-sm text-black/70 font-medium  text-right">
                  {item.stars}
                </span>
                <div className="flex-1 h-[5px] bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full"
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
                <span className="text-xs sm:text-sm text-black/70 font-medium text-right">
                  {item.percentage}%
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Pros */}
        <div className="bg-[#DCFCE7]/50 p-4 sm:p-5 h-full rounded-lg">
          <div className="flex items-center gap-1 mb-2">
            <span className="text-[11px]">
              <FaRegCircleCheck className="text-green-600 text-sm sm:text-lg " />
            </span>
            <span className="text-xs sm:text-base md:text-lg font-semibold tracking-[1.2px] uppercase text-green-600">
              TOP PROS
            </span>
          </div>
          {pros.map((pro, idx) => (
            <div
              key={idx}
              className="flex flex-col  gap-2 mb-3 sm:mb-4 md:mb-5"
            >
              <h3 className="text-sm md:text-base font-medium text-black/80 inline-flex justify-between items-center ">
                {pro.label}
                <span className="text-xs sm:text-sm font-semibold text-[#16A34A] w-7 text-right">
                  {pro.percentage}%
                </span>
              </h3>
              <div className="w-full">
                <div className="flex-1 h-[5px] bg-[#BBF7D0]/50 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#16A34A] rounded-full"
                    style={{ width: `${pro.percentage}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Cons */}
        <div className="bg-[#FEF2F2]/50 p-4 sm:p-5 h-full rounded-lg">
          <div className="flex items-center gap-1 mb-2">
            <span className="text-[11px]">
              <IoIosCloseCircleOutline className="text-red-600 text-lg" />
            </span>
            <span className="text-xs sm:text-base md:text-lg font-semibold tracking-[1.2px] uppercase text-red-600">
              TOP CONS
            </span>
          </div>
          {cons.map((con, idx) => (
            <div
              key={idx}
              className="flex flex-col  gap-2 mb-3 sm:mb-4 md:mb-5"
            >
              <h3 className="text-sm md:text-base font-medium text-black/80 inline-flex justify-between items-cente">
                {con.label}{" "}
                <span className="text-xs sm:text-sm font-semibold text-red-600 w-7 text-right">
                  {con.percentage}%
                </span>
              </h3>
              <div className="w-full">
                <div className="flex-1 h-[5px] bg-[#FECACA]/50 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#DC2626] rounded-full"
                    style={{ width: `${con.percentage}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RatingSummary;
