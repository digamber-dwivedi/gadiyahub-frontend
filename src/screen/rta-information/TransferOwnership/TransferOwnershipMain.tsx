"use client";

import React from "react";
import TransferOwnershipInfo from "./TransferOwnershipInfo";
import WhenRequiredWhy from "./WhenRequiredWhy";
import FixedBackgroundInfo from "../common/FixedBackgroundInfo";
import LoanEligibilitySection from "@/screen/vehicle_loan/components/LoanEligibilitySection";
import ProcessInfoSection from "../common/ProcessInfoSection";
import TipsSection from "../common/TipsSection";
import FaqSection from "@/screen/vehicle_loan/components/FaqSection";
import { faqData } from "@/screen/vehicle_loan/constants/faqData";
import { useStaticPagePlacement } from "@/redux/services/content";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { createSectionMap } from "@/shared/utils/createSectionMap";
import {
  validityData,
  feeData,
  reasonsData,
  tipsArray,
} from "../constants/transferOwnershipData";

const TransferOwnershipMain = () => {
  const { data } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.TRANSFER_VEHICLE_OWNERSHIP,
  });

  const sectionsMap = createSectionMap(data?.data?.sections);

  return (
    <>
      <TransferOwnershipInfo
        images={sectionsMap["Transfer Vehicle Ownership"] || []}
      />
      <WhenRequiredWhy images={sectionsMap["Required"] || []} />
      <FixedBackgroundInfo
        cards={[validityData, feeData]}
        images={sectionsMap["Documents Required Bg Image"] || []}
      />
      <LoanEligibilitySection images={sectionsMap["Loan Eligibility"] || []} />
      <ProcessInfoSection
        title="Process of Transfer"
        items={reasonsData}
        images={sectionsMap["Process Transfer"] || []}
      />
      <TipsSection tips={tipsArray} images={sectionsMap["Useful Tips"] || []} />
      <FaqSection faqs={faqData} />
    </>
  );
};

export default TransferOwnershipMain;
