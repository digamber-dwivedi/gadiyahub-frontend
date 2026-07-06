"use client";

import { SectionWrapper } from "@/components/comman";
import { useState, useEffect } from "react";
import { imagesProps } from "../type";
import { feeData } from "../constants/FancyNoFeeRangeData";

const FancyNumberFeeRange: React.FC<imagesProps> = ({ images, isLoading }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <SectionWrapper className="w-full rounded-2xl !bg-gradient-to-br !from-white !to-blue-50 !border-0 my-8 sm:my-10 md:my-16 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-primary/5 rounded-full"></div>
      <div className="absolute -bottom-24 -left-24 w-56 h-56 bg-secondary/10 rounded-full"></div>

      <div className="container mx-auto sm:px-4 md:px-6 py-10 relative z-10">
        <div className="grid lg:grid-cols-2 gap-10 items-center">
          {/* Left Side - Text & Table */}
          <div
            className={`transition-all duration-700 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
          >
            <div className="mb-2">
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs sm:text-sm font-medium mb-2 sm:mb-4">
                Pricing Guide
              </span>
            </div>

            <h2 className=" text-xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-2 sm:mb-4">
              <span className="text-primary">Fancy Number</span> Fee Range{" "}
              <span className="font-medium text-gray-700 max-sm:text-base">
                (Approx)
              </span>
            </h2>

            <p className="text-gray-600 mb-4 sm:mb-8 text-sm sm:text-lg leading-relaxed">
              The fee varies from state to state. Below is the average fee range
              for different categories of fancy numbers. Final prices may depend
              on the auction.
            </p>

            {/* Enhanced Table */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100">
              <div className="grid grid-cols-3 bg-primary text-white text-sm py-4 px-2 sm:px-5 font-semibold">
                <div>Category</div>
                <div>Example Numbers</div>
                <div>Approx Fee (₹)</div>
              </div>

              <div className="divide-y divide-gray-100">
                {feeData.map((item, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-3 sm:p-5 p-2 hover:bg-blue-50/50 transition-colors duration-300 group"
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <div className="font-semibold text-gray-900 flex items-center max-sm:text-sm">
                      <span className="w-2 h-2 bg-primary rounded-full mr-3 group-hover:scale-125 transition-transform"></span>
                      {item.category}
                    </div>
                    <div className="text-gray-600 font-mono max-sm:text-sm">
                      {item.example}
                    </div>
                    <div className="text-primary font-semibold sm:font-bold max-sm:text-xs">
                      {item.fee}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 text-sm text-gray-500 italic">
              * Prices may vary based on availability and demand
            </div>
          </div>

          {/* Right Side - Enhanced Image Container */}
          <div
            className={`flex justify-center items-center transition-all duration-700 delay-300 ${isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"}`}
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl rotate-3"></div>
              <div className="relative bg-white rounded-2xl p-2 shadow-xl border border-gray-100 w-full max-w-md h-64 flex justify-center items-center">
                {isLoading ? (
                  <div className="animate-pulse bg-gray-200 w-full h-full rounded-xl" />
                ) : (
                  images[0]?.url && (
                    <img
                      src={images[0].url}
                      alt="Fancy Number Fee Illustration"
                      className="rounded-xl w-full h-full object-cover transition-opacity duration-700 opacity-0"
                      onLoad={(e) => (e.currentTarget.style.opacity = "1")}
                    />
                  )
                )}
              </div>

              {/* Floating elements */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-lg shadow-md py-2 px-4 border border-gray-100">
                <div className="text-xs text-gray-500">Most Popular</div>
                <div className="font-bold text-primary">Single Digit</div>
              </div>

              <div className="absolute -top-4 -right-4 bg-white rounded-lg shadow-md py-2 px-4 border border-gray-100">
                <div className="text-xs text-gray-500">Best Value</div>
                <div className="font-bold text-secondary">Lucky Numbers</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
export default FancyNumberFeeRange;
