"use client";

import React from "react";
import VehicleTaxInfo from "./VehicleTaxInfo";
import FaqSection from "@/screen/vehicle_loan/components/FaqSection";
import { faqData } from "@/screen/vehicle_loan/constants/faqData";
import TipsSection from "../common/TipsSection";
import RoadTaxInfo from "./RoadTaxInfo";
import { useStaticPagePlacement } from "@/redux/services/content";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { createSectionMap } from "@/shared/utils/createSectionMap";
import RoadTaxPenalties from "./RoadTaxPenalties";
import { SectionWrapper } from "@/components/comman";

const VehicleTaxMain = () => {
  const tipsArray = [
    "Check your tax due date – Always note your tax due date for timely payment.",
    "Use online payment – Use RTO portals or authorized apps to make payments fast and secure.",
    "Save receipts – Download or print receipts after payment for future reference.",
    "Advance payment option – Some states offer yearly/quarterly advance tax payment options; make use of them.",
  ];

  const { data, isLoading } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.MANAGING_VEHICLE_TAX,
  });

  const sectionsMap = createSectionMap(data?.data?.sections);

  return (
    <>
      <VehicleTaxInfo />
      <SectionWrapper className="space-y-4 sm:space-y-10 md:space-y-16 py-8 lg:py-12 max-sm:!px-0">
        <RoadTaxInfo
          isLoading={isLoading}
          images={sectionsMap["Road Tax Information"] || []}
        />
        <RoadTaxPenalties
          isLoading={isLoading}
          images={sectionsMap["Penalties Non-Payment"] || []}
        />
      </SectionWrapper>
      <TipsSection
        isLoading={isLoading}
        images={sectionsMap["Useful Tips"] || []}
        tips={tipsArray}
      />
      <FaqSection faqs={faqData} />
    </>
  );
};

export default VehicleTaxMain;
