import React from "react";
import type { CompareHighlightsProps } from "./types/highlights";

const CompareHighlights: React.FC<CompareHighlightsProps> = ({
  title,
  vehicles,
}) => {
  return (
    <section
      id="higlights"
      className="w-full flex flex-col gap-2 sm:gap-5   overflow-hidden mt-5 sm:mt-6"
    >
      {/* title */}
      <h3 className="text-lg sm:text-xl xl:text-2xl font-semibold">{title}</h3>

      {/* vehicles wrapper */}
      <div className="grid grid-cols-2 gap-4 sm:gap-6  justify-center ">
        {vehicles.map((vehicle, vIndex) => (
          <div key={vIndex} className="flex flex-col gap-4 md:gap-5  w-full">
            <h4 className="text-base sm:text-lg xl:text-xl tracking-[1.6px] text-center">
              {vehicle.vehicleName}
            </h4>

            <ul className=" w-full grid sm:grid-cols-2 rounded-lg sm:rounded-xl max-h-[280px] overflow-y-auto md:max-h-none md:overflow-visible no-scrollbar bg-[#E8EEF5] py-4 sm:gap-x-4">
              {vehicle.highlights.map((item, index) => (
                <li
                  key={index}
                  // style={{ backgroundColor: item.bgColor || "#E8EEF5" }}
                  className=" px-2 sm:px-3  xl:px-4 py-1 text-primary text-lg sm:text-xl border-b border-primary/20"
                >
                  <span className="text-xs sm:text-sm text-black tracking-[1.6px] sm:tracking-[3.6px] block">
                    {item.label}
                  </span>
                  {item.value}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CompareHighlights;
