"use client";

import React, { useState } from "react";
import CommonHeadCard from "@/screen/model-detailsV2/common/CommonHeadCard";
import TopSellingVarient from "@/screen/model-detailsV2/model-emicalculator/TopSellingVarient";
import VariantsPriceByCity from "@/screen/model-detailsV2/model-emicalculator/VariantsPriceByCity";
import AllVarientEmiTabs from "@/screen/model-detailsV2/model-emicalculator/AllVarientEmiTabs";
import VariantsEmi from "@/screen/model-detailsV2/model-emicalculator/VariantsEmi";
import UsersReviewSection from "@/screen/model-detailsV2/review-section/model-user-review/UsersReviewSection";
import ImpactEmi from "@/screen/model-detailsV2/model-emicalculator/ImpactEmi";
import LoanInfoCardPremium from "@/screen/vehicle_details/components/LoanInfoCard";
import HybridEvVehicles from "@/screen/model-detailsV2/model-emicalculator/HybridEvVehicles";
import MonthlyEmi from "@/screen/model-detailsV2/model-emicalculator/MonthlyEmi";

const Page = () => {
  const [commonTab, setCommonTab] = useState<"all" | "automatic" | "manual">(
    "all",
  );
  const [fuelTab, setFuelTab] = useState<"all" | "petrol" | "diesel">("all");

  return (
    <div className="px-3 flex flex-col gap-10 md:gap-[60px] pb-10 xl:pb-[60px]">
      <CommonHeadCard
        title="Tata Nexon EMI Calc"
        description="Use the Tata Nexon EMI calculator to estimate your monthly payments based on loan amount, interest rate, and tenure in seconds."
      />

      <VariantsEmi />

      <AllVarientEmiTabs
        commonTab={commonTab}
        setCommonTab={setCommonTab}
        fuelTab={fuelTab}
        setFuelTab={setFuelTab}
      />

      <VariantsPriceByCity commonTab={commonTab} fuelTab={fuelTab} />

      <TopSellingVarient />
      {/* impact of emis section */}
      <div className="flex max-md:flex-col gap-6 xl:gap-10">
        <ImpactEmi />
        <LoanInfoCardPremium />
      </div>
      <MonthlyEmi />
      <HybridEvVehicles />
      {/* ──  Model Compare section ─────────────────────────────────── */}
      {/* {model && <ModelCompareSection data={model} />} */}
      {/* review section  */}
      <UsersReviewSection />
    </div>
  );
};

export default Page;
