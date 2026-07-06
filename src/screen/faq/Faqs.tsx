"use client";
import { ImageWrapper, SectionWrapper } from "@/components/comman";
import { useStaticPagePlacement } from "@/redux/services/content";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { faqsData } from "@/shared/constants/data/faqsData";
import { createSectionMap } from "@/shared/utils/createSectionMap";
import React, { useState } from "react";

const Faqs = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setActiveIndex(index === activeIndex ? 0 : index);
  };

  const { data } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.FAQ,
  });

  const sectionsMap = createSectionMap(data?.data?.sections);
  const faqImg = sectionsMap["FAQ Image"] || [];

  return (
    <SectionWrapper className="my-10 px-3">
      <div className="flex flex-col-reverse md:flex-row items-center gap-10">
        {/* Left: FAQ content */}
        <div className="w-full md:w-1/2">
          <h2 className="text-3xl font-bold text-gray-800 mb-5">
            <span className="text-primary">Frequently</span> Asked Questions
          </h2>
          <div className="space-y-3">
            {faqsData.map((item, index) => (
              <div
                key={index}
                className={`collapse collapse-arrow border border-primary/40 bg-base-100 mb-3 rounded-box transition-shadow duration-300 max-w-7xl ${
                  activeIndex === index
                    ? "shadow-[0_6px_0px_#20569C] border-primary/100"
                    : " shadow-sm"
                }`}
              >
                <input
                  type="checkbox"
                  className="!p-3 sm:!min-h-[55px] !min-h-[30px]"
                  checked={activeIndex === index}
                  onChange={() => toggleAccordion(index)}
                />
                <div
                  className={`collapse-title sm:p-4 !p-3 sm:!min-h-[55px] !min-h-[30px] text-md font-medium ${
                    activeIndex === index
                      ? "font-semibold text-primary"
                      : "font-medium"
                  }`}
                >
                  {item.question}
                </div>
                <div className="collapse-content overflow-auto">
                  <div className="text-gray-600 max-h-64 overflow-auto text-[12px] sm:text-sm space-y-2">
                    {item.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Image */}
        <div className="w-full md:w-1/2 flex justify-center items-start">
          {faqImg[0]?.url && (
            <div className="w-full relative h-64 md:h-80">
              <ImageWrapper
                src={faqImg[0]?.url}
                alt="FAQ Illustration"
                fill
                className="object-contain"
              />
            </div>
          )}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Faqs;
