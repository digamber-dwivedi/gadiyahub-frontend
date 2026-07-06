// components/VinInfo.tsx
"use client";

import { SectionWrapper } from "@/components/comman";
import { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";

export default function VinInfo() {
  const [activeAccordion, setActiveAccordion] = useState<number | null>(0);
  const toggleAccordion = (index: number) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };
  const accordionItems = [
    {
      title: "🔹 Where can you find the VIN?",
      content: (
        <ul className="list-disc pl-6 space-y-2 text-sm lg:text-base text-base-content/80 mb-2 sm:mb-6">
          <li>
            🚪 Driver-side door frame – On a sticker/plate as soon as you open
            the door.
          </li>
          <li>
            📍 Dashboard (below the front glass) – Visible through the
            windshield.
          </li>
          <li>
            🔧 Engine bay (inside the bonnet) – Engraved on the plate/chassis.
          </li>
          <li>
            📑 RC, Insurance & Invoice – Printed on all official documents.
          </li>
        </ul>
      ),
    },
    {
      title: "🔹 How to check VIN step by step?",
      content: (
        <ol className="list-decimal pl-6 space-y-2 text-sm lg:text-base text-base-content/80 mb-2 sm:mb-6">
          <li>
            Locate the 17-digit VIN on the car (door frame, dashboard, or engine
            bay).
          </li>
          <li>
            Match it with RC, Insurance, and Invoice documents — they must be
            identical.
          </li>
          <li>
            Decode the year & month → The 10th and 11th digits show
            manufacturing details.
          </li>
          <li>
            Verify variant & color → Dealer confirms it with the company
            database.
          </li>
          <li>
            Compare with dealer’s invoice — VIN must match exactly, otherwise
            raise a query.
          </li>
        </ol>
      ),
    },
  ];

  return (
    <>
      <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-gray-800 to-gray-300 rounded-full" />
      <SectionWrapper className="bg-gradient-to-br from-base-100 via-base-200 to-primary/5 relative overflow-hidden rounded-2xl">
        <div id="vin" />
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
        <div className="mx-auto relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left Content */}
            <div className="order-2 lg:order-1">
              <div className="mb-2">
                <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs sm:text-sm font-medium mb-2 sm:mb-4">
                  Vehicle Identification
                </span>
              </div>
              <div className="inline-block relative mb-4">
                <h2 className="text-lg md:text-xl lg:text-2xl xl:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-1 leading-tight">
                  What is VIN?
                </h2>
                 <span className="absolute -bottom-2 sm:-bottom-3 left-1/2 transform -translate-x-1/2 w-16 sm:w-20 h-1 bg-primary rounded"></span>
              </div>
              {/* VIN Explanation */}
              <div className="mb-8">
                <p className="lg:text-base text-sm text-base-content/90 leading-relaxed mb-4">
                  The{" "}
                  <strong className="text-primary">
                    VIN (Vehicle Identification Number)
                  </strong>{" "}
                  is a unique{" "}
                  <strong className="text-secondary">17-character code</strong>{" "}
                  that works like a fingerprint for your car. Checking the VIN
                  ensures you are getting the correct model, variant, and
                  manufacturing year.
                </p>
                <p className="lg:text-base text-sm text-base-content/90 leading-relaxed">
                  For first-time buyers, verifying the VIN is as important as
                  checking the name on a wedding card. If the VIN is wrong → the
                  car is wrong. 🚫
                </p>
              </div>
              {/* Where to find VIN */}
              <div className="space-y-4 mb-4">
                {accordionItems.map((item, index) => (
                  <div
                    key={index}
                    className={`rounded-xl shadow-md transition-all duration-300 overflow-hidden ${
                      activeAccordion === index
                        ? "bg-gradient-to-r from-primary/5 to-secondary/5 border-l-4 border-secondary"
                        : "bg-base-100 hover:bg-base-200/50"
                    }`}
                  >
                    <button
                      className="w-full flex justify-between items-center p-3 lg:p-5 text-left"
                      onClick={() => toggleAccordion(index)}
                      aria-expanded={activeAccordion === index}
                    >
                      <span
                        className={`text-sm sm:text-base lg:text-lg font-semibold ${
                          activeAccordion === index
                            ? "text-secondary"
                            : "text-primary"
                        }`}
                      >
                        {item.title}
                      </span>
                      <svg
                        className={`w-5 h-5 transition-transform duration-300 ${
                          activeAccordion === index
                            ? "rotate-180 text-secondary"
                            : "text-primary"
                        }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                    <div
                      className={`px-2 lg:px-5 transition-all duration-300 overflow-auto ${
                        activeAccordion === index ? "max-h-40 pb-5" : "max-h-0"
                      }`}
                    >
                      <div className="lg:text-base text-sm content/80 leading-relaxed">
                        {item.content}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              {/* Benefits */}
              <div className="bg-green-50 border border-green-200 text-green-700 p-3 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <FaCheckCircle className="text-green-600" />
                  <h4 className="font-semibold">Benefits of Checking VIN:</h4>
                </div>
                <ul className="list-disc pl-6 space-y-1 text-sm">
                  <li>✔ Ensures the correct model & variant.</li>
                  <li>✔ Avoids old stock or wrong car delivery.</li>
                  <li>✔ Protects resale value & warranty.</li>
                  <li>
                    ✔ Prevents insurance, registration, and claim issues later.
                  </li>
                </ul>
              </div>
            </div>
            {/* Right Image */}
            <div className="order-1 md:order-2 flex justify-center">
              <div className="relative">
                <div className="rounded-2xl shadow-2xl overflow-hidden border-4 border-white relative z-10">
                  <img
                    src="assets/ic_guide/vin-info.png"
                    alt="VIN Information"
                    className="w-full h-auto max-h-[300px] md:max-h-[600px] object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-24 h-24 bg-primary/10 rounded-xl -z-10"></div>
                <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-secondary/10 rounded-xl -z-10"></div>
              </div>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </>
  );
}
