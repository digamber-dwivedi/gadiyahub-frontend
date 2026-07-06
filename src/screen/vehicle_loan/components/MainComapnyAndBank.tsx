"use client";

import React from "react";
import ContinuousSlider from "./ContinuousSlider";
import { bankProps } from "../type";
import { SectionWrapper } from "@/components/comman";
import { companyNames } from "../constants/financeData";

const MainComapnyAndBank: React.FC<bankProps> = ({ images, isLoading }) => {
  const banks = images.map((img) => ({
    name: img.mediaKey,
    logo: img.url,
  }));

  const companies = [...companyNames].map((name, i) => ({
    name,
    logo: "",
  }));

  return (
    <>
      {/* BANK SECTION */}
      <SectionWrapper className="rounded-xl bg-[url('/assets/ic_loan/bg-bank-slider.png')] bg-cover bg-center bg-no-repeat text-center">
        <h2 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent inline">
          Main Bank
        </h2>
        <p className="text-gray-600 mb-8 max-sm:text-xs">
          Main Finance Banks provide secured loan options with competitive
          interest rates.
        </p>

        <ContinuousSlider items={banks} cardType="bank" isLoading={isLoading} />
        <ContinuousSlider items={banks} cardType="bank" reverse />
      </SectionWrapper>

      {/* COMPANY SECTION */}
      <SectionWrapper className="rounded-xl text-center mt-6 sm:mt-12 !border-0 bg-transparent">
        <h2 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent inline">
          Main Finance Company
        </h2>
        <p className="text-gray-600 max-sm:text-xs mb-8">
          Explore top finance companies and NBFCs offering easy vehicle loan
          solutions with flexible EMI options and quick approval.
        </p>

        <ContinuousSlider
          items={companies}
          cardType="company"
          slidesPerView="auto"
        />
        <ContinuousSlider
          items={companies}
          cardType="company"
          slidesPerView="auto"
          reverse
        />
      </SectionWrapper>

      {/* Linear smooth scroll fix */}
      <style jsx global>{`
        .continuous-swiper .swiper-wrapper {
          transition-timing-function: linear !important;
        }
      `}</style>
    </>
  );
};

export default MainComapnyAndBank;
