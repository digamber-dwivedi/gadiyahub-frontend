import { SectionWrapper } from "@/components/comman";
import { useStaticPagePlacement } from "@/redux/services/content";
import { texts } from "@/shared/ui-texts/texts";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { createSectionMap } from "@/shared/utils/createSectionMap";
import Image from "next/image";
import React from "react";

const Mandatory = () => {
  const { trafficRule } = texts;
  const { data: staticPageData } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.MANDATORY_RULES,
  });

  const sectionsMap = createSectionMap(staticPageData?.data?.sections);
  const mandatoryRulesData = sectionsMap["Mandatory Rules"] || [];

  return (
    <>
      <SectionWrapper className="bg-primary/2 border border-gray-200 rounded-lg my-5 p-4 shadow-sm">
        {/* Main Heading */}
        <h2 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-primary border-l-4 border-primary pl-1 mb-1">
          {trafficRule.mandatory}{" "}
          <span className="text-black">{trafficRule.mandatoryDes}</span>
        </h2>
        <p className="text-gray-500 mt-2 text-xs sm:text-sm">
          {trafficRule.mandatoryDes}
        </p>

        {/* Traffic Signs Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 sm:gap-4 gap-2 mt-6">
          {mandatoryRulesData?.map((sign) => (
            <div
              key={sign.order}
              className="bg-white shadow-sm border border-gray-200 rounded-md sm:p-3 p-2 flex flex-col items-center text-center group hover:shadow-lg hover:border-primary transition-all"
            >
              <Image
                src={sign.url}
                alt={sign.altText}
                width={64}
                height={64}
                className="w-16 h-16 object-contain mb-2"
              />
              <span className="sm:text-sm text-[12px] sm:font-semibold text-gray-700 group-hover:text-primary">
                {sign.altText}
              </span>
            </div>
          ))}
        </div>
      </SectionWrapper>
    </>
  );
};

export default Mandatory;
