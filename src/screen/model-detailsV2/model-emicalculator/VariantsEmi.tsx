"use client";

import { useState, useMemo } from "react";
import { variants } from "./data/VarientsEmiData";
import { calculateEMI } from "./emi/utils";
import type { VariantEmi } from "./types/VarientsEmi";
import UsedHeading from "@/components/ui/heading/UsedHeading";
import { GrCircleAlert } from "react-icons/gr";

const durations = [12, 24, 36, 48, 60, 72];

const formatCurrency = (num: number) => `₹${num.toLocaleString("en-IN")}`;

export default function VariantsEmi() {
  const [variant, setVariant] = useState<VariantEmi>(variants[0]);
  const [downPercent, setDownPercent] = useState(20);
  const [rate, setRate] = useState(9.5);
  const [months, setMonths] = useState(60);

  // On-Road Price Calculation
  const onRoadPrice = useMemo(() => {
    const tax = variant.price * 0.1; // 10% tax (edit as needed)
    const charges = 50000; // fixed charges
    return variant.price + tax + charges;
  }, [variant]);

  const downPayment = useMemo(
    () => (onRoadPrice * downPercent) / 100, //  use onRoadPrice
    [onRoadPrice, downPercent],
  );

  const loanAmount = onRoadPrice - downPayment; //  use onRoadPrice

  const emi = useMemo(
    () => calculateEMI(loanAmount, rate, months),
    [loanAmount, rate, months],
  );

  return (
    <section>
      <UsedHeading heading="All Varients EMI Calc  " />
      {/* GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-[64%_33%] sm:mb-8 gap-4 sm:gap-6 mt-4 xl:mt-6 px-1">
        {/* LEFT (Select Box) */}
        <div className="flex flex-col gap-4 xl:gap-5">
          <div className="bg-[#F3F3FB] flex flex-col gap-3 sm:gap-4 rounded-lg sm:rounded-xl p-3 sm:p-4">
            <div className="flex gap-4 max-sm:flex-col sm:items-center justify-between">
              <div>
                <h2 className="text-primary text-base sm:text-lg font-semibold">
                  Select Car Variant
                </h2>
                <p className="text-sm sm:text-base text-[#434751]">
                  Choose model to update base price
                </p>
              </div>

              {/* select varients  */}
              <select
                className="w-full border bg-white border-white outline-none rounded-lg p-3 sm:hidden"
                value={variant.id}
                onChange={(e) =>
                  setVariant(
                    variants.find((v) => v.id === e.target.value) ||
                      variants[0],
                  )
                }
              >
                {variants.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name}
                  </option>
                ))}
              </select>

              {/*  Dynamic On-Road Price */}
              <div className="bg-[#E8EEF5] sm:bg-transparent p-3 sm:p-0 rounded-sm">
                <p className="text-xs text-[#434751] font-semibold uppercase tracking-[0.6px]">
                  On-Road Price
                </p>
                <h3 className="text-primary text-lg sm:text-xl font-bold leading-normal">
                  {formatCurrency(onRoadPrice)}
                </h3>
              </div>
            </div>

            {/* select varients  */}
            <select
              className="w-full border bg-white border-white outline-none rounded-lg p-3 max-sm:hidden"
              value={variant.id}
              onChange={(e) =>
                setVariant(
                  variants.find((v) => v.id === e.target.value) || variants[0],
                )
              }
            >
              {variants.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.name}
                </option>
              ))}
            </select>

            {/* monthly EMI calculator section for mobile view  */}
            <div className="sm:hidden">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <div className="w-[6px] h-6 rounded-full bg-[#B90C55]"> </div>
                <h3 className="text-lg font-semibold ">Your Monthly EMI</h3>
              </div>
              <div className="text-2xl sm:text-3xl text-primary font-bold">
                {formatCurrency(emi.monthlyEmi)}
              </div>
            </div>
          </div>

          <div className="bg-[#F3F3FB] flex flex-col  sm:gap-4 rounded-lg sm:rounded-xl p-3 sm:p-4">
            {/* Down Payment */}
            <div className="mb-6">
              <div className="flex justify-between mb-2">
                <span className="text-sm text-[#434751] font-semibold uppercase tracking-[1.4px] ">
                  Down Payment
                </span>
                <span className="text-sm bg-white px-2 py-1 rounded">
                  {downPercent}% |{" "}
                  <span className="text-primary font-semibold">
                    {" "}
                    {formatCurrency(downPayment)}
                  </span>
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={downPercent}
                onChange={(e) => setDownPercent(Number(e.target.value))}
                className="w-full range range-primary range-[8px] sm:range-xs "
              />
            </div>

            {/* Interest */}
            <div className="mb-6">
              <div className="flex justify-between mb-2">
                <span className="text-sm text-[#434751] font-semibold uppercase tracking-[1.4px] ">
                  Interest Rate (p.a.)
                </span>
                <span className="text-sm bg-white px-2 py-1 rounded text-primary font-semibold">
                  {rate}%
                </span>
              </div>
              <input
                type="range"
                min={5}
                max={15}
                step={0.1}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full range range-primary range-[8px] sm:range-xs "
              />
            </div>
            {/*loan Duration */}
            <div>
              <span className="text-sm text-[#434751] font-semibold uppercase tracking-[1.4px] ">
                Loan Duration (Months)
              </span>
              <div className="flex flex-wrap gap-2 sm:gap-3 xl:gap-4 pt-3 sm:pt-4">
                {durations.map((d) => (
                  <button
                    key={d}
                    onClick={() => setMonths(d)}
                    className={`px-4 sm:px-5 xl:px-6 py-2 rounded-lg border border-[#E8E7EF] font-semibold text-xs sm:text-base ${
                      months === d ? "bg-primary text-white" : "bg-[#E8E7EF]"
                    }`}
                  >
                    {d}M
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT (EMI Box) */}
        <div className="flex flex-col gap-5 xl:gap-6">
          {/* monthly emi details box */}
          <div className="bg-white rounded-2xl p-3 sm:p-6 shadow flex flex-col gap-10 sm:gap-[50px]  h-fit">
            <div>
              <div className="max-sm:hidden">
                <div className="flex items-center gap-2 mb-3 sm:mb-4">
                  <div className="w-[6px] h-6 rounded-full bg-[#B90C55]"> </div>
                  <h3 className="text-lg font-semibold ">Your Monthly EMI</h3>
                </div>
                <div className="text-2xl sm:text-3xl text-primary font-bold">
                  {formatCurrency(emi.monthlyEmi)}
                </div>
                <p className="text-sm text-gray-500 mb-6">
                  For {months / 12} year tenure @ {rate}% p.a.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex justify-between sm:border-t border-[#C3C6D3]/10 pt-4">
                  <span className="text-sm font-medium">Loan Amount</span>
                  <span className="text-base sm:text-lg font-semibold">
                    {formatCurrency(emi.loanAmount)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#C3C6D3]/10 pt-4">
                  <span className="text-sm font-medium">Total Interest</span>
                  <span className="text-base sm:text-lg font-semibold">
                    {formatCurrency(emi.totalInterest)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#C3C6D3]/10 pt-4">
                  <span className="text-[#B90C55] text-sm uppercase font-bold">
                    Total Payable
                  </span>
                  <span className="text-lg sm:text-xl text-primary font-bold">
                    {formatCurrency(emi.totalPayable)}
                  </span>
                </div>
              </div>
            </div>

            <button className=" bg-gradient-to-r from-[#B90C55] to-[#20569C] text-white py-3 rounded-xl font-medium text-sm sm:text-base">
              GET BEST BANK OFFERS
            </button>
          </div>

          {/* Financial  tips box */}
          {/* <div className="bg-[#1A4FA0]/10 p-3 sm:p-4 rounded-lg sm:rounded-xl w-full flex items-start gap-3">
            <span>
              <GrCircleAlert className="text-primary text-base sm:text-lg" />
            </span>
            <div>
              <h6 className="text-primary text-xs sm:text-sm font-bold leading-[140%]">
                Financial Tip
              </h6>
              <p className=" text-xs  leading-[150%]">
                Increasing your down payment by just 5% could save you nearly
                ₹65,000 in interest over the loan tenure.
              </p>
            </div>
          </div> */}
        </div>
      </div>
    </section>
  );
}
