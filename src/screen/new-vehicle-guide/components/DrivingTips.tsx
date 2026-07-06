"use client";
import { SectionWrapper } from "@/components/comman";
import React from "react";
import { tips } from "../constants/DrivingTips";

const DrivingTips = () => {
  return (
    <>
      <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-gray-800 to-gray-300 rounded-full" />
      <SectionWrapper className="rounded-2xl px-4 sm:px-6 py-6 sm:py-10">
        {/* Header */}
        <header className="text-center mb-6" id="driving-tips">
          <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            🚦 First 1-Year Driving & Usage Tips
          </h1>
          <p className="text-sm md:text-base opacity-90 mt-2">
            Detailed Guide with Hidden Tips for New Car Owners
          </p>
        </header>
        {/* Tips Grid */}
        <div className="block md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Horizontal Scroll for small screens */}
          <div className="flex md:hidden overflow-x-auto gap-4 pb-4">
            {tips.map((tip, index) => {
              const Icon = tip.icon; // ✅ correct: curly braces + const
              return (
                <div
                  key={index}
                  className="flex-shrink-0 w-68 bg-white rounded-xl p-4 shadow hover:shadow-md transition-transform duration-300 hover:-translate-y-1 border-l-4"
                  style={{ borderLeftColor: tip.color }}
                >
                  <div className="text-2xl mb-2" style={{ color: tip.color }}>
                    <Icon className="text-primary text-lg sm:text-xl" />
                  </div>
                  <h3 className="text-sm font-semibold text-gray-800 mb-2">
                    {tip.title}
                  </h3>
                  <ul className="space-y-1 text-black text-sm">
                    {tip.points.map((point, i) => (
                      <li key={i} className="flex items-start gap-1">
                        <span className="text-sm" style={{ color: tip.color }}>
                          •
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
          {/* Grid for medium+ screens */}
          {tips.map((tip, index) => {
            const Icon = tip.icon;
            return (
              <div
                key={index}
                className="bg-white max-md:hidden rounded-xl p-4 shadow hover:shadow-md transition-transform duration-300 hover:-translate-y-1 border-l-4"
                style={{ borderLeftColor: tip.color }}
              >
                <div className="text-3xl mb-3" style={{ color: tip.color }}>
                  <Icon className="text-primary text-lg sm:text-xl" />
                </div>
                <h3 className="text-sm sm:text-base font-semibold text-gray-800 mb-3">
                  {tip.title}
                </h3>
                <ul className="space-y-2 text-gray-600 text-sm">
                  {tip.points.map((point, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-sm" style={{ color: tip.color }}>
                        •
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </SectionWrapper>
    </>
  );
};

export default DrivingTips;
