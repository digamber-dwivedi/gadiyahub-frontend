import React from "react";
import RTOHead from "./RTOHead";
import FaqSection from "@/screen/vehicle_loan/components/FaqSection";
import { faqData } from "@/screen/vehicle_loan/constants/faqData";

const RTOCodeMain = () => {
  return (
    <>
      <RTOHead />
      <FaqSection faqs={faqData} />
    </>
  );
};

export default RTOCodeMain;
