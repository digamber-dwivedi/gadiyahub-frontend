"use client";

import React from "react";
import NocInfo from "./NocInfo";
import InfoSection from "../common/InfoSection";
import LoanEligibilitySection from "@/screen/vehicle_loan/components/LoanEligibilitySection";
import ProcessInfoSection from "../common/ProcessInfoSection";
import TipsSection from "../common/TipsSection";
import FaqSection from "@/screen/vehicle_loan/components/FaqSection";
import { faqData } from "@/screen/vehicle_loan/constants/faqData";
import { useStaticPagePlacement } from "@/redux/services/content";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { createSectionMap } from "@/shared/utils/createSectionMap";
import { documentsList, reasonsData, tipsArray } from "../constants/nocData";

const NocMain = () => {
  const { data } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.NO_OBJECTION_CERTIFICATE,
  });

  const sectionsMap = createSectionMap(data?.data?.sections);

  return (
    <>
      <NocInfo />
      <InfoSection
        items={documentsList}
        images={sectionsMap["Documents Required"] || []}
      />
      <LoanEligibilitySection images={sectionsMap["Loan Eligibility"] || []} />
      <ProcessInfoSection
        title="Process to Apply"
        imagePosition="left"
        items={reasonsData}
        images={sectionsMap["Process Apply"] || []}
      />
      <TipsSection tips={tipsArray} images={sectionsMap["Useful Tips"] || []} />
      <FaqSection faqs={faqData} />
    </>
  );
};

export default NocMain;
