"use client";

import React from "react";
import HPInfo from "../common/HPInfo";
import LoanEligibilitySection from "@/screen/vehicle_loan/components/LoanEligibilitySection";
import ProcessInfoSection from "../common/ProcessInfoSection";
import TipsSection from "../common/TipsSection";
import { faqData } from "@/screen/vehicle_loan/constants/faqData";
import FaqSection from "@/screen/vehicle_loan/components/FaqSection";
import FixedBackgroundInfo from "../common/FixedBackgroundInfo";
import { useStaticPagePlacement } from "@/redux/services/content";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { createSectionMap } from "@/shared/utils/createSectionMap";
import {
  reasonsData,
  tipsArray,
  validityData,
  feeData,
} from "../constants/endorsementData";

const Endorsement: React.FC = () => {
  const { data } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.ENDORSEMENTS_RC,
  });

  const sectionsMap = createSectionMap(data?.data?.sections);

  return (
    <>
      <HPInfo
        title="Endorsements in RC"
        introPoints={[
          "Endorsement means correcting or updating any mistakes or missing details in the RC (Registration Certificate).",
          "These mistakes can be clerical (typing errors), wrong spelling, father’s name, address, or mismatches with other documents.",
        ]}
        whenRequiredPoints={[
          "Name Correction (if there is a spelling mistake or the name is written incorrectly).",
          "Father’s / Husband’s Name Correction",
          "Address Correction / Update",
          "Vehicle Details Mistake (like color, engine number, chassis number, etc., if entered incorrectly).",
          "Clerical Mistakes (errors made at the time of RTO entry).",
        ]}
        images={sectionsMap["Endorsements RC"] || []}
        whenRequiredHeading="🔹 What Mistakes Can Be Corrected Through Endorsement?"
      />
      <FixedBackgroundInfo
        cards={[validityData, feeData]}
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

export default Endorsement;
