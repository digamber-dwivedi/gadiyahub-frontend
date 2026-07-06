import React from "react";
import type { KeyDifferncesProps } from "./types/highlights";
import { keyDifferencesData } from "./data/HighlightsData";
import KeySpecification from "./KeySpecification";
import ColorOptions from "./ColorOptions";

const KeyDiffernces: React.FC<KeyDifferncesProps> = ({ title }) => {
  return (
    <section id="overview" className="py-10 xl:pt-[60px]">
      <div className="flex flex-col gap-4 md:gap-5">
        {/* dynamic title */}
        <h2 className="text-xl sm:text-2xl md:text-2xl xl:text-[32px] sm:leading-[150%] font-semibold">
          {title}
        </h2>

        <div className="w-full bg-white p-[16px_12px] sm:p-[20px_16px] xl:p-[40px_24px] rounded-lg rounde-xl drop-shadow-lg overflow-hidden">
          <h3 className="text-lg sm:text-xl xl:text-2xl leading-[150%] inline-flex items-center gap-1 font-semibold">
            <span className="w-6 sm:w-[32px] h-[2px] bg-black"></span> Key
            Differences
          </h3>

          <div className="flex gap-4 sm:gap-5 xl:gap-6 mt-4 sm:mt-5 overflow-scroll no-scrollbar">
            {keyDifferencesData.map((item) => (
              <div
                key={item.id}
                className="w-full min-w-[280px] sm:min-w-[400px] xl:min-w-[464px] px-3 py-4 sm:p-5 xl:p-6 border-l-4 rounded-lg flex flex-col gap-4 sm:gap-5 bg-[#F3F3F5]"
                style={{ borderColor: item.borderColor }}
              >
                <span>{item.icon}</span>

                <div>
                  <h4 className="text-base md:text-lg font-semibold">
                    {item.title}
                  </h4>

                  <p className="text-sm sm:text-base text-[#44474A] leading-[150%]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <KeySpecification />

      <ColorOptions />
    </section>
  );
};

export default KeyDiffernces;
