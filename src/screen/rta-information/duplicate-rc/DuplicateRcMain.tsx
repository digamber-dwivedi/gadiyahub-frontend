"use client";

import React from "react";
import DuplicateRCinfo from "./DuplicateRCinfo";
import InfoSection from "../common/InfoSection";
import LoanEligibilitySection from "@/screen/vehicle_loan/components/LoanEligibilitySection";
import FeeStructure from "../common/FeeStructure";
import ProcessInfoSection from "../common/ProcessInfoSection";
import TipsSection from "../common/TipsSection";
import FaqSection from "@/screen/vehicle_loan/components/FaqSection";
import { faqData } from "@/screen/vehicle_loan/constants/faqData";
import { useStaticPagePlacement } from "@/redux/services/content";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { createSectionMap } from "@/shared/utils/createSectionMap";
import {
  documentsList,
  feeItems,
  reasonsData,
  tipsArray,
} from "../constants/duplicateRcData";

const DuplicateRcMain = () => {
  const { data } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.DUPLICATE_RC,
  });

  const sectionsMap = createSectionMap(data?.data?.sections);

  return (
    <>
      <DuplicateRCinfo images={sectionsMap["Duplicate RC"] || []} />
      <InfoSection
        items={documentsList}
        images={sectionsMap["Documents Required"] || []}
      />
      <LoanEligibilitySection images={sectionsMap["Loan Eligibility"] || []} />
      <FeeStructure
        title="Fee Structure (Approx.)"
        images={sectionsMap["Fee Structure"] || []}
        items={feeItems}
        note="Duplicate RC fee varies from state to state"
      />
      <ProcessInfoSection
        title="Process to Apply"
        imagePosition="left"
        images={sectionsMap["Process Apply"] || []}
        items={reasonsData}
      />
      <TipsSection tips={tipsArray} images={sectionsMap["Useful Tips"] || []} />
      <FaqSection faqs={faqData} />
    </>
  );
};

export default DuplicateRcMain;
