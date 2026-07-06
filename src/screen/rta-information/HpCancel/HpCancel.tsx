"use client";

import React from "react";
import HPInfo from "../common/HPInfo";
import InfoSection from "../common/InfoSection";
import LoanEligibilitySection from "@/screen/vehicle_loan/components/LoanEligibilitySection";
import ProcessInfoSection from "../common/ProcessInfoSection";
import TipsSection from "../common/TipsSection";
import { faqData } from "@/screen/vehicle_loan/constants/faqData";
import FaqSection from "@/screen/vehicle_loan/components/FaqSection";
import { useStaticPagePlacement } from "@/redux/services/content";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { createSectionMap } from "@/shared/utils/createSectionMap";
import {
  documentsList,
  reasonsData,
  tipsArray,
} from "../constants/hpCancelData";

const HpCancel: React.FC = () => {
  const { data } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.HYPOTHECATION_CANCELLATION,
  });

  const sectionsMap = createSectionMap(data?.data?.sections);

  return (
    <>
      <HPInfo
        title="Hypothecation (HP) Cancellation"
        introPoints={[
          "Hypothecation Cancellation means that when your vehicle loan is fully cleared, the bank/financier’s name is removed from the RTO records.",
          "On the RC (Registration Certificate), “Hypothecation” will continue to appear until the loan is completely cleared.",
          "After the loan is closed, HP cancellation is mandatory to ensure that the RC shows complete ownership of the vehicle in your name.",
        ]}
        whenRequiredPoints={[
          "When the vehicle loan is fully repaid.",
          "When you want to sell your vehicle and need to show clear ownership on the RC.",
          "To keep the RC clean for applying for future loans.",
          "For insurance claims and during ownership transfer, HP cancellation is also required.",
        ]}
        images={sectionsMap["Hypothecation Cancellation"] || []}
      />
      <InfoSection
        items={documentsList}
        images={sectionsMap["Documents Required"] || []}
      />
      <LoanEligibilitySection images={sectionsMap["Loan Eligibility"] || []} />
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

export default HpCancel;
