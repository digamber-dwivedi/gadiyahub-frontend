// SpeedLimitSection.tsx
"use client";

import { SectionWrapper } from "@/components/comman";
import React from "react";

// Data array for speed limits
const speedLimits = [
  {
    type: "Motor vehicles carrying 9 or more passengers (besides driver)",
    speed: "80",
  },
  {
    type: "Motor vehicles carrying up to 8 passengers (besides driver)",
    speed: "100",
  },
  {
    type: "Goods vehicles (Carriage of goods)",
    speed: "80",
  },
  {
    type: "Quadricycle",
    speed: "70",
  },
  {
    type: "Three-wheeled vehicles",
    speed: "60",
  },
  {
    type: "Motorcycles",
    speed: "80",
  },
];

const SpeedLimitSection = () => {
  return (
    <SectionWrapper className="py-8 rounded-2xl">
      <div className="mx-auto flex flex-col md:flex-row items-center gap-8">
        {/* Left Side Content */}
        <div className="md:w-1/2">
          <h2 className="text-2xl font-bold mb-4 text-primary">
            🚗 Speed Limits per Hour
          </h2>
          <p className="text-gray-600 mb-6">
            Every vehicle has a fixed speed limit for safe driving. Following these limits reduces accidents and keeps you and others safe on the road.
          </p>

          <table className="w-full text-left border-collapse">
            <thead>
              <tr>
                <th className="border-b-2 border-gray-300 pb-2 text-sm font-medium">Type of Vehicle</th>
                <th className="border-b-2 border-gray-300 pb-2 text-sm font-medium">Maximum Speed (Km/hr)</th>
              </tr>
            </thead>
            <tbody>
              {speedLimits.map((item, index) => (
                <tr key={index} className="odd:bg-gray-50 even:bg-white">
                  <td className="py-3 px-2 text-sm">{item.type}</td>
                  <td className="py-3 px-2 text-sm">{item.speed}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Right Side Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src="/assets/ic_rta/speedlimit.png"
            alt="Car accident and police illustration"
            className="w-full max-w-sm"
          />
        </div>
      </div>
    </SectionWrapper>
  );
};

export default SpeedLimitSection;
