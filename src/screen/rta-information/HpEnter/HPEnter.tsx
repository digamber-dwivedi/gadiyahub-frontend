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
} from "../constants/hpEntryData";

const HPEnter: React.FC = () => {
  const { data } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.HYPOTHECATION_ENTRY,
  });

  const sectionsMap = createSectionMap(data?.data?.sections);

  return (
    <>
      <HPInfo
        title="Hypothecation (HP) Entry"
        introPoints={[
          "Hypothecation Entry means when you purchase a vehicle on loan, the bank/financier’s name is endorsed on the vehicle’s RC (Registration Certificate).",
          "This process officially shows in RTO records that the vehicle is under loan.",
          "Once the loan is cleared, Hypothecation also needs to be removed (HP Termination).",
        ]}
        whenRequiredPoints={[
          "When a vehicle loan is taken for purchase (car, bike, commercial vehicle, etc.).",
          "For RTO records to add the name of the bank/financier.",
          "After completing loan repayment, for HP removal.",
          "At the time of vehicle sale/transfer, if the loan is cleared, HP termination becomes mandatory.",
        ]}
        images={sectionsMap["Hypothecation Entry"] || []}
      />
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
export default HPEnter;
