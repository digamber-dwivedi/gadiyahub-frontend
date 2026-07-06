import React from "react";
import { SectionWrapper } from "@/components/comman";
import { guarantorContent } from "../constants/guarantor";
import { InfoCardType } from "../type";

const GuarantorSection = () => {
  return (
    <SectionWrapper className="rounded-xl bg-transparent my-8 max-md:!border-gray-500 !border-l-0 !border-r-0">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 xl:gap-12">
        {/* Left Content */}
        <div className="place-content-center">
          <p className="text-gray-600 font-medium flex items-center gap-2">
            <span className="text-brown-600">Required</span>
            <span className="w-10 h-[1px] bg-gray-400"></span>
          </p>
          <h2 className="sm:text-4xl text-xl font-bold text-primary mt-2 leading-snug">
            {guarantorContent.heading} <br /> {guarantorContent.guide}
          </h2>
          <p className="text-gray-500 max-sm:text-sm mt-2">
            {guarantorContent.subHeading}
          </p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 mt-6 max-sm:text-sm text-gray-700">
            {guarantorContent.bulletPoints.map((point, idx) => (
              <li key={idx}>• {point}</li>
            ))}
          </ul>
        </div>

        {/* Right Content (Cards) */}
        <div className="flex max-sm:flex-col items-center gap-2 xl:gap-6">
          <div className="flex max-sm:!flex-col min-[850px]:flex-row lg:w-full lg:max-w-[270px] flex-col lg:flex-col items-center gap-2 xl:gap-6">
            {guarantorContent.cards.slice(0, 2).map((card, idx) => {
              const infoCard = card as InfoCardType;
              const Icon = infoCard.icon;
              return (
                <div
                  key={idx}
                  className="p-2 bg-white max-sm:w-full sm:max-w-[270px] h-fit border border-[#6C635433] rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-primary transition duration-300"
                >
                  <div className="flex items-start gap-2 mb-2 flex-col">
                    <div className="bg-blue-50 p-3 rounded-lg">
                      <Icon className="text-primary text-xl" />
                    </div>
                    <h3 className="font-semibold text-[16px] text-[#3b3935]">
                      {infoCard.title}
                    </h3>
                  </div>

                  {infoCard.type === "list" &&
                    infoCard.description?.map((desc, i) => (
                      <p key={i} className="text-[#252423] text-sm mb-1">
                        {i + 1}. {desc}
                      </p>
                    ))}

                  {infoCard.type === "ul" && (
                    <ul className="text-[#252423] text-sm pl-5 list-disc">
                      {infoCard.list?.map((item, i) => (
                        <li key={i}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>

          {"badge" in guarantorContent.cards[2] && (
            <div className="p-2 sm:p-4 bg-white w-full max-sm:w-full sm:max-w-[270px] max-[850px]:!h-fit h-full lg:h-fit border border-[#6C635433] rounded-xl shadow-sm hover:shadow-lg hover:-translate-y-1 hover:border-primary transition duration-300">
              <div className="flex items-start gap-3 mb-4 flex-col">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <span className="font-semibold text-primary text-[16px]">
                    {guarantorContent.cards[2].badge}
                  </span>
                </div>
                <h3 className="font-semibold text-[16px] text-[#3b3935]">
                  {guarantorContent.cards[2].title}
                </h3>
              </div>
              <p className="text-[#252423] text-sm">
                {guarantorContent.cards[2].description}
              </p>
            </div>
          )}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default GuarantorSection;
