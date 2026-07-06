"use client";
import React, { useState } from "react";
import { TopluxuryIcon } from "./common/ComapreIcon";
import { IoIosArrowUp } from "react-icons/io";
import { vehicleComparisonData } from "./data/HighlightsData";

const KeySpecification = () => {
  const { vehicleAName, vehicleBName, specs } = vehicleComparisonData;

  // state for collapse
  const [isOpen, setIsOpen] = useState(true);

  const toggleSection = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <section className="bg-[#E8EEF5] w-full p-3 sm:p-4 lg:p-6 rounded-lg sm:rounded-xl drop-shadow-sm mt-6 sm:mt-10 ">
      {/* title */}
      <div
        className="flex items-center justify-between cursor-pointer"
        onClick={toggleSection}
      >
        <div className="flex items-center gap-1 sm:gap-2">
          <span>
            <TopluxuryIcon />
          </span>
          <h4 className="text-base sm:text-lg md:text-xl font-semibold">
            Key Sepecification
          </h4>
        </div>

        {/* rotate icon when closed */}
        <span
          className={`transition-transform duration-300 ${
            isOpen ? "rotate-0" : "rotate-180"
          }`}
        >
          <IoIosArrowUp />
        </span>
      </div>

      {/* content (collapsible) */}
      {isOpen && (
        <ul className="bg-white grid grid-cols-2 mt-5 sm:mt-6">
          {specs.map((item, index) => (
            <React.Fragment key={index}>
              {/* Vehicle A */}
              <li className="text-sm sm:text-base font-medium sm:font-semibold border border-collapse border-[#E8EEF5] p-2 md:p-3">
                <span className="block text-[10px] sm:text-xs text-[#75777A] font-normal">
                  {vehicleAName} {item.label}
                </span>
                {item.valueA}
              </li>

              {/* Vehicle B */}
              <li className="text-sm sm:text-base font-medium sm:font-semibold border border-collapse border-[#E8EEF5] p-2 md:p-3">
                <span className="block text-[10px] sm:text-xs text-[#75777A] font-normal">
                  {vehicleBName} {item.label}
                </span>
                {item.valueB}
              </li>
            </React.Fragment>
          ))}
        </ul>
      )}
    </section>
  );
};

export default KeySpecification;
