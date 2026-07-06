// ProsCons.tsx

import UsedHeading from "@/components/ui/heading/UsedHeading";
import React from "react";
import { IoMdThumbsUp } from "react-icons/io";
import {
  IoCarOutline,
  IoCheckmarkCircleSharp,
  IoCloseCircleSharp,
} from "react-icons/io5";
import { MdThumbDown } from "react-icons/md";
import { vehicleData } from "./data/ModelData";

const ModelProsCons = () => {
  const sections = [
    {
      title: "Key Pros",
      icon: <IoMdThumbsUp className="text-base sm:text-lg text-[#006E37]" />,
      bgColor: "bg-[#6BFE9C]/30",
      textColor: "text-[#006E37]",
      listIcon: (
        <IoCheckmarkCircleSharp className="text-base sm:text-lg text-[#006E37]" />
      ),
      data: vehicleData.pros,
    },

    {
      title: "Key Cons",
      icon: <MdThumbDown className="text-base sm:text-lg text-[#D60027]" />,
      bgColor: "bg-[#D60027]/20",
      textColor: "text-[#D60027]",
      listIcon: (
        <IoCloseCircleSharp className="text-base sm:text-lg text-[#D60027] rotate-90" />
      ),
      data: vehicleData.cons,
    },
  ];

  return (
    <section className="px-3 2xl:px-0">
      <h2 className="sm:text-2xl text-lg font-semibold">
        <span className="text-primary">Maruti Suzuki Brezza </span> Pros & Cons
      </h2>

      <div className="mt-4">
        <div className="bg-white   p-3 sm:p-4 md:p-5 xl:p-6 rounded-lg sm:rounded-xl drop-shadow-lg">
          <div className="flex flex-col gap-4 sm:gap-5 md:gap-6">
            {/* header */}
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded sm:rounded-lg bg-[#E8EEF5]">
                <IoCarOutline className="text-xl sm:text-2xl" />
              </span>

              <h4 className="text-base sm:text-lg md:text-xl font-semibold">
                {vehicleData.name}
              </h4>
            </div>
            {/* pros and cons  */}
            <div className="flex max-sm:flex-col gap-4">
              {/* reusable sections */}
              {sections.map((section, index) => (
                <div
                  key={index}
                  className={`w-full ${section.bgColor} py-4 px-3 sm:p-4 md:p-5 rounded-lg sm:rounded-xl`}
                >
                  <h6
                    className={`text-sm ${section.textColor} font-semibold tracking-[1.6px] inline-flex items-center gap-1`}
                  >
                    {section.icon}
                    {section.title}
                  </h6>

                  <ul className="flex flex-col gap-2 sm:gap-3 mt-3 sm:mt-4">
                    {section.data.map((item, itemIndex) => (
                      <li
                        key={itemIndex}
                        className="text-sm sm:text-base font-medium inline-flex items-center gap-1 sm:gap-2"
                      >
                        {section.listIcon}
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ModelProsCons;
