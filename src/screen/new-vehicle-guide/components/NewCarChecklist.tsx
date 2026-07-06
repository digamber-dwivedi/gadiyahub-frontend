"use client";
import { SectionWrapper } from "@/components/comman";
import Image from "next/image";
import React from "react";
import { checklist, combinedChecklist } from "../constants/NewCarDeliveryChecklist";

export default function NewCarChecklist() {
  return (
    <>
      <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-gray-800 to-gray-300 rounded-full" />
      <SectionWrapper className="bg-white my-6 sm:my-10 rounded-2xl px-4 sm:px-6 py-6 sm:py-10">
        <div id="delivery-day" className="flex flex-col items-center">
          {/* Heading */}
          <div className="inline-flex justify-center flex-col">
            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text mb-1 text-transparent text-center">
              New Car Delivery Day Checklist (Final Version)
            </h2>
            <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-gray-800 to-gray-300 rounded-full !mb-8" />
          </div>

          {/* First 2 sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 mb-8 w-full">
            {checklist.slice(0, 2).map((point, idx) => (
              <div key={idx} className="relative border-b border-gray-300 pb-3 sm:pb-4">
                <div className="inline-block">
                  <h3 className="text-sm sm:text-base font-semibold text-primary mb-2 sm:mb-3">
                    {point.title}
                  </h3>
                  <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-primary to-gray-300 rounded-full" />
                </div>
                <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm text-gray-700">
                  {point.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Combined Section with Image */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-center mb-8 border-b border-gray-300 pb-3 sm:pb-4">
            <div>
              <div className="inline-block">
                <h3 className="text-sm sm:text-base font-semibold text-primary mb-2 sm:mb-3">
                  {combinedChecklist.title}
                </h3>
                <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-primary to-gray-300 rounded-full" />
              </div>
              <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm text-gray-700">
                {combinedChecklist.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="flex justify-center mt-2 md:mt-0">
              <Image
                src={combinedChecklist.image}
                alt="Car Checklist"
                width={400}
                height={300}
                className="w-full max-w-[350px] sm:max-w-[400px] h-auto rounded-xl shadow-md"
              />
            </div>
          </div>

          {/* Remaining Sections */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 w-full">
            {checklist.slice(2).map((point, idx) => (
              <div key={idx} className="relative border-b border-gray-300 pb-3 sm:pb-4">
                <div className="inline-block">
                  <h3 className="text-sm sm:text-base font-semibold text-primary mb-2 sm:mb-3">
                    {point.title}
                  </h3>
                  <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-primary to-gray-300 rounded-full" />
                </div>
                <ul className="list-disc pl-5 sm:pl-6 space-y-2 text-sm text-gray-700">
                  {point.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Closing Note */}
          <p className="mt-6 sm:mt-8 text-center text-gray-800 font-medium text-sm">
            👉 By following this checklist, your new car delivery experience will be
            completely <span className="text-primary font-semibold">stress-free and safe</span>.
          </p>
        </div>
      </SectionWrapper>
    </>
  );
}
