"use client";
import React, { useState } from "react";
import VehicleInsuranceForm from "./components/VehicleInsuranceForm";
import InsuranceAccordion from "./components/InsuranceAccordion";
import InsuranceCompaniesList from "./components/InsuranceCompaniesList";
import RisksSection from "./components/RisksSection";
import PremiumFactors from "./components/PremiumFactors";
import ClaimTimeline from "./components/ClaimTimeline";
import CancellationAndIRDA from "./components/CancellationAndIRDA";

const VehicleInsurance = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="my-4 px-3">
      {/* Form */}
      <VehicleInsuranceForm />
      {/* Accordion */}
      <InsuranceAccordion
        openIndex={openIndex}
        toggleAccordion={toggleAccordion}
      />
      {/* Insurance Companies Section */}
      <InsuranceCompaniesList />

      {/* RISK SECTION */}
      <RisksSection />

      {/* PREMIUM FACTORS SECTION */}
      <PremiumFactors />

      {/* Time Line Section */}
      <ClaimTimeline />

      {/* Cancellation of insurance & IMPORTANCE OF IRDA IN INSURANCE SECTOR */}
      <CancellationAndIRDA />
    </div>
  );
};

export default VehicleInsurance;
