"use client";

import React from "react";
import VehicleLoanForm from "./components/VehicleLoanForm";
import GuarantorSection from "./components/GuarantorSection";
import MainComapnyAndBank from "./components/MainComapnyAndBank";
import CibilInfoSection from "./components/CibilInfoSection";
import LoanEligibilitySection from "./components/LoanEligibilitySection";
import FaqSection from "./components/FaqSection";
import { faqData } from "./constants/faqData";
import LoanInfoSection from "./components/LoanInfoSection";
import EligibilityCriteria from "./components/EligibilityCriteria";
import { useStaticPagePlacement } from "@/redux/services/content";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { createSectionMap } from "@/shared/utils/createSectionMap";
import CibilImprove from "./components/CibilImprove";

const VehicleLoan = () => {
  const { data, isLoading } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.VEHICLE_LOAN,
  });

  const sectionsMap = createSectionMap(data?.data?.sections);

  const bankImages = sectionsMap["Bank Image"] || [];
  const cibilInfoImages = sectionsMap["CIBIL Info"] || [];

  return (
    <div className="my-4 px-3">
      <VehicleLoanForm />
      <LoanInfoSection />
      <GuarantorSection />
      <MainComapnyAndBank images={bankImages} isLoading={isLoading} />
      <CibilInfoSection images={cibilInfoImages} isLoading={isLoading} />
      <EligibilityCriteria
        isLoading={isLoading}
        images={sectionsMap["Eligibility Criteria"] || []}
      />
      <LoanEligibilitySection
        isLoading={isLoading}
        images={sectionsMap["Loan Eligibility"] || []}
      />
      <CibilImprove />
      <FaqSection faqs={faqData} />
    </div>
  );
};

export default VehicleLoan;
