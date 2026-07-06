"use client";
import React from "react";
import { SectionWrapper } from "@/components/comman";
import { BsCheckCircle } from "react-icons/bs";
import { conclusions } from "../constants/FinalConclusion";

export default function FinalConclusion() {
  return (
    <>
      <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-gray-800 to-gray-300 rounded-full" />
      <SectionWrapper className="bg-white !border-0 rounded-2xl shadow-sm">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8">
          <div className="flex justify-center items-center mb-4">
            <div className="bg-green-50 p-3 rounded-full">
              <BsCheckCircle className="w-6 h-6 sm:w-8 sm:h-8 text-green-600" />
            </div>
          </div>

          <div className="inline-block">
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">
              Final Conclusion
            </h2>
            <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-primary to-gray-300 rounded-full" />
          </div>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed mb-4">
            Every brand has its own strengths — some excel in resale value and low
            maintenance, while others stand out in safety or premium feel.
          </p>

          <div className="bg-blue-50 inline-flex px-4 py-2 rounded-lg border border-blue-100">
            <h3 className="text-sm sm:text-base font-semibold text-blue-800">
              ✨ Brand Tips & Resale Value
            </h3>
          </div>
        </div>
        {/* 2 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mx-auto">
          {conclusions.map((item, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-2 sm:p-4 border border-gray-100 hover:border-blue-200 transition-colors duration-200 h-full"
            >
              <div className="flex items-start gap-3 h-full">
                <div className="bg-white rounded-lg w-8 h-8 flex items-center justify-center flex-shrink-0 border border-gray-200 max-sm:hidden">
                  <span className="text-sm font-semibold text-gray-700">{index + 1}</span>
                </div>

                <div className="flex-1 min-w-0">
                  <p className="text-gray-700 text-sm mb-3 leading-relaxed">
                    <strong>{item.brand}:</strong> <span className="font-semibold text-green-700 bg-green-100 px-1.5 py-0.5 rounded">
                      {item.tip.split("→")[0].trim()}
                    </span> {item.tip}
                  </p>
                  <div className="flex items-start gap-2">
                    <span className="text-yellow-500 mt-0.5 flex-shrink-0">📌</span>
                    <p className="text-xs leading-relaxed">
                      <span className="font-medium">Resale:</span> {item.resale}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Footer Note */}
        <div className="text-center mt-8">
          <p className="text-gray-800 text-sm">
            Choose based on your needs for long-term value
          </p>
        </div>
      </SectionWrapper>
    </>
  );
}