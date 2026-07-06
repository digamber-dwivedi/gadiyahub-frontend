"use client";

import React from "react";
import FixedBackgroundInfo from "../common/FixedBackgroundInfo";
import LoanEligibilitySection from "@/screen/vehicle_loan/components/LoanEligibilitySection";
import ProcessInfoSection from "../common/ProcessInfoSection";
import FeeStructure from "../common/FeeStructure";
import FaqSection from "@/screen/vehicle_loan/components/FaqSection";
import { faqData } from "@/screen/vehicle_loan/constants/faqData";
import TransportPermitInfo from "./TransportPermitInfo";
import TypesTransportPermits from "./TypesTransportPermits";
import { useStaticPagePlacement } from "@/redux/services/content";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { createSectionMap } from "@/shared/utils/createSectionMap";
import {
  feeData,
  feeItems,
  reasonsData,
  validityData,
} from "../constants/transportPermitData";

const TransportPermitMain = () => {
  const { data, isLoading } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.ISSUING_TRANSPORT_PERMITS,
  });

  const sectionsMap = createSectionMap(data?.data?.sections);

  return (
    <>
      <TransportPermitInfo />
      <TypesTransportPermits
        isLoading={isLoading}
        images={sectionsMap["Transport Permits"] || []}
      />
      <FixedBackgroundInfo
        isLoading={isLoading}
        cards={[validityData, feeData]}
        images={sectionsMap["Transport Permit bg image"] || []}
      />
      <LoanEligibilitySection
        isLoading={isLoading}
        images={sectionsMap["Loan Eligibility"] || []}
      />
      <ProcessInfoSection
        isLoading={isLoading}
        title="Process to Apply for a Transport Permit"
        items={reasonsData}
        images={sectionsMap["Apply Transport Permit"] || []}
      />
      <FeeStructure
        isLoading={isLoading}
        title="Fee Structure (Approx.)"
        items={feeItems}
        images={sectionsMap["Fee Structure"] || []}
        note="Fees may differ from state to state and also vary based on the type of vehicle."
      />
      <FaqSection faqs={faqData} />
    </>
  );
};

export default TransportPermitMain;
