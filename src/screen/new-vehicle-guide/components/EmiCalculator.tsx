"use client";

import { SectionWrapper } from "@/components/comman";
import React from "react";
import { FaArrowRight } from "react-icons/fa";
import Link from "next/link"; // Import Link

const EmiCalculator = () => {
  return (
    <>
    <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-gray-800 to-gray-300 rounded-full" />
      <SectionWrapper className="!bg-white !border-0 rounded-2xl my-6 sm:my-10">
        <div className="mx-auto sm:px-3 md:px-4 lg:px-6 flex flex-col items-center" id="income">
          {/* Heading */}
          <div className="inline-block mb-2 sm:mb-3">
            <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent ">
              EMI Calculator
            </h2>
            <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-gray-800 to-gray-300 rounded-full" />
          </div>

          <p className="text-center max-w-2xl md:max-w-3xl mx-auto mb-6 sm:mb-8 text-sm md:text-base">
            Enter your salary, select the interest rate and percentage of your
            salary you can invest. We’ll show you the EMI and suggest vehicles
            within your budget and help you select your dream ride.
          </p>
          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-[38%_58%] gap-6 sm:gap-8 lg:gap-10 items-start">
            {/* Left - Calculator Image */}
            <Link href="/new-vehicle-guide/vehicles-by-emi" className="flex justify-center">
              <img
                src="/assets/ic_guide/emi-calculator.png"
                alt="EMI Calculator"
                className="w-4/5 sm:w-3/4 md:w-full max-w-xs sm:max-w-md md:max-w-lg rounded-lg"
              />
            </Link>
            {/* Right - Vehicle Cards & Info */}
            <div className="w-full">
              <img
                src="/assets/ic_guide/vehicle-slide.png"
                alt="Vehicles Slide"
                className="w-full max-w-xs sm:max-w-md md:max-w-xl mx-auto rounded-lg"
              />
      
              {/* Info Text */}
              <div className="mt-6 sm:mt-8 text-gray-700 text-sm md:text-base leading-relaxed">
                <p className="mb-2 sm:mb-3">
                  We have calculated the EMI based on a 5-year tenure at 9.5% interest.
                  However, finance companies and banks usually offer loans for up to 7
                  years. The EMI amount will vary depending on the loan tenure and the
                  interest rate, which can range between 8.5% to 14%.
                </p>
                <p className="mb-2 sm:mb-3">
                  Generally, lenders provide 75% to 95% funding of the on-road price of
                  the vehicle. Loan approval depends on your CIBIL score and income
                  eligibility.
                </p>
                <p className="flex items-start gap-2">
                  👉 For more details, check our{" "}
                  <span className="font-semibold">Loan Guide</span>.
                </p>
              </div>
              {/* CTA Buttons */}
              <div className="flex flex-row flex-nowrap gap-2 sm:gap-4 mt-3 sm:mt-8">
                <Link href="/vehicle-loan">
                  <button className="flex items-center justify-center gap-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-2 sm:px-5 py-2.5 sm:py-3 rounded-lg cursor-pointer shadow-md hover:shadow-lg transition-all text-base">
                    More Info about Loan <FaArrowRight />
                  </button>
                </Link>
                <Link href="/new-vehicle-guide/vehicles-by-emi">
                  <button className="flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white px-2 sm:px-5 py-2.5 sm:py-3 rounded-lg cursor-pointer shadow-md hover:shadow-lg transition-all text-base">
                    Explore Vehicles According to your EMI <FaArrowRight />
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
};

export default EmiCalculator;
