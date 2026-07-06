"use client";

import { SectionWrapper } from "@/components/comman";
import React from "react";
import { FaCheckCircle, FaInfoCircle } from "react-icons/fa";

const BudgetGuide = () => {
  return (
    <>
    <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-gray-800 to-gray-300 rounded-full" />
      <SectionWrapper className="bg-gradient-to-b from-white to-blue-50 rounded-2xl !border-0">
        <div id="budget" className="px-3 sm:px-4 md:px-6">
          {/* Heading */}
          <div className="relative flex items-center text-center flex-col">
            <h2 className="text-base sm:text-lg md:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent flex items-center gap-2 mb-3 sm:mb-5">
              Budget & Expenses Guide
            </h2>
             <span className="absolute -bottom-0 left-1/2 transform -translate-x-1/2 w-16 sm:w-20 h-1 bg-primary rounded"></span>
          </div>
          {/* Intro */}
          <p className="text-black text-sm md:text-base leading-relaxed mb-2 sm:mb-3">
            Buying a new car is an exciting and special moment for everyone. But
            just choosing a car is not enough — it’s very important to plan your
            finances properly before making the purchase.
          </p>
          <p className="text-black text-sm md:text-base leading-relaxed mb-4 sm:mb-6">
            If you don’t manage your budget well, you may face unexpected expenses
            or financial stress later on.
          </p>
          {/* Learn List */}
          <div className="bg-white border border-gray-200 rounded-xl p-3 sm:p-5 md:p-6 shadow-sm mb-4 sm:mb-6">
            <p className="text-gray-800 text-sm md:text-base mb-3 sm:mb-4">
              In this section, you’ll get simple and practical steps to help you set
              your budget easily. You’ll learn:
            </p>
            <ul className="space-y-2 sm:space-y-3">
              <li className="flex items-start gap-2 text-black text-sm md:text-base">
                <FaCheckCircle className="text-primary mt-0.5 sm:mt-1 flex-shrink-0" />
                <span>
                  <span className="font-medium text-primary">
                    How much you should spend
                  </span>{" "}
                  by considering your monthly income, savings, and loan repayment
                  capacity
                </span>
              </li>
              <li className="flex items-start gap-2 text-black text-sm md:text-base">
                <FaCheckCircle className="text-primary mt-0.5 sm:mt-1 flex-shrink-0" />
                <span>
                  <span className="font-medium text-primary">
                    How registration fees, insurance, maintenance, fuel, and other
                    hidden costs
                  </span>{" "}
                  add up to the total expense, beyond just the car’s price
                </span>
              </li>
              <li className="flex items-start gap-2 text-black text-sm md:text-base">
                <FaCheckCircle className="text-primary mt-0.5 sm:mt-1 flex-shrink-0" />
                <span>
                  <span className="font-medium text-primary">
                    How to break down every cost
                  </span>{" "}
                  and create a realistic and affordable budget that works for you
                </span>
              </li>
            </ul>
          </div>
          {/* Closing Note */}
          <p className="text-black text-sm md:text-base leading-relaxed mb-4 sm:mb-6">
            If you follow these steps, you’ll be better prepared for unexpected
            expenses and enjoy using your car without any stress. A well-planned
            budget will not only help you save money but also support your family’s
            financial security.
          </p>
          {/* Highlighted Tip */}
          <div className="bg-red-50 border-l-4 border-red-500 p-3 sm:p-4 rounded-md">
            <p className="text-sm md:text-base text-red-600 font-semibold flex gap-2 items-start">
              <FaInfoCircle className="mt-0.5 sm:mt-1 flex-shrink-0" />
              Tip: You should choose a car whose EMI is around{" "}
              20% to 30% of your monthly income
              to ensure your finances remain balanced.
            </p>
            <p className="text-sm md:text-base text-red-600 mt-2 pl-5 sm:pl-6">
              However, if you don’t have any other loans, you can go up to{" "}
              <span className="font-bold">40% to 50%</span> of your income while
              still managing your expenses comfortably.
            </p>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
};

export default BudgetGuide;
