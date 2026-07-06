import UsedHeading from "@/components/ui/heading/UsedHeading";
import React from "react";
import { IoMdThumbsUp } from "react-icons/io";
import {
  IoCarOutline,
  IoCheckmarkCircleSharp,
  IoCloseCircleSharp,
} from "react-icons/io5";
import { MdThumbDown } from "react-icons/md";
import { vehiclesData } from "./data/HighlightsData";

const ProsCons = () => {
  return (
    <section id="proscons" className="pb-10 xl:pb-[60px]">
      <UsedHeading heading="Pros & Cons" />

      {/* responsive grid for 2 vehicles */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 mt-5 sm:mt-6">
        {vehiclesData.map((vehicle) => (
          <div
            key={vehicle.id}
            className="bg-white gap-4 p-3 sm:p-4 md:p-5 xl:p-6 rounded-lg sm:rounded-xl drop-shadow-lg"
          >
            <div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
              {/* header */}
              <div className="flex items-center gap-2 sm:gap-3">
                <span className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded sm:rounded-lg bg-[#E8EEF5]">
                  <IoCarOutline className="text-xl sm:text-2xl" />
                </span>
                <h4 className="text-base sm:text-lg md:text-xl font-semibold">
                  {vehicle.name}
                </h4>
              </div>

              {/* pros */}
              <div className="w-full bg-[#6BFE9C]/30 py-4 px-3 sm:p-4 md:p-5 rounded-lg sm:rounded-xl">
                <h6 className="text-sm text-[#006E37] font-semibold tracking-[1.6px] inline-flex items-center gap-1">
                  <IoMdThumbsUp className="text-base sm:text-lg text-[#006E37]" />
                  Key Pros
                </h6>

                <ul className="flex flex-col gap-2 sm:gap-3 mt-3 sm:mt-4">
                  {vehicle.pros.map((pro, index) => (
                    <li
                      key={index}
                      className="text-sm sm:text-base font-medium inline-flex items-center gap-1 sm:gap-2"
                    >
                      <IoCheckmarkCircleSharp className="text-base sm:text-lg text-[#006E37]" />
                      {pro}
                    </li>
                  ))}
                </ul>
              </div>

              {/* cons */}
              <div className="w-full bg-[#D60027]/20 py-4 px-3 sm:p-4 md:p-5 rounded-lg sm:rounded-xl">
                <h6 className="text-sm text-[#D60027] font-semibold tracking-[1.6px] inline-flex items-center gap-1">
                  <MdThumbDown className="text-base sm:text-lg text-[#D60027]" />
                  Key Cons
                </h6>

                <ul className="flex flex-col gap-2 sm:gap-3 mt-3 sm:mt-4">
                  {vehicle.cons.map((con, index) => (
                    <li
                      key={index}
                      className="text-sm sm:text-base font-medium inline-flex items-center gap-1 sm:gap-2"
                    >
                      <IoCloseCircleSharp className="text-base sm:text-lg text-[#D60027] rotate-90" />
                      {con}
                    </li>
                  ))}
                </ul>
              </div>

              {/* review */}
              <div className="border-t border-[#E1E8ED] pt-3 sm:pt-4 flex justify-between items-center">
                <p className="text-sm sm:text-base text-[#586064]">
                  Review Score
                </p>
                <h5 className="text-base sm:text-lg font-semibold">
                  {vehicle.reviewScore}
                  <span className="text-xs sm:text-base text-[#737C7F]">
                    /5
                  </span>
                </h5>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProsCons;
