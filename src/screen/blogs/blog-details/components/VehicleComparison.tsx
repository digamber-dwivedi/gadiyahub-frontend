"use client";
import React from "react";
import { SectionWrapper } from "@/components/comman";

// Comparison Data
const comparisonData = {
  competitors: ["BMW G310R", "KTM Duke 390", "Yamaha R3"],
  features: [
    {
      label: "Engine",
      values: [
        "313cc, Single Cylinder",
        "373cc, Single Cylinder",
        "321cc, Parallel Twin",
      ],
    },
    {
      label: "Power",
      values: ["34 HP @ 9,500 rpm", "43 HP @ 9,000 rpm", "42 HP @ 10,750 rpm"],
    },
    {
      label: "Torque",
      values: ["28 Nm", "37 Nm", "29.5 Nm"],
    },
    {
      label: "Top Speed",
      values: ["143 km/h", "167 km/h", "170 km/h"],
    },
    {
      label: "Mileage",
      values: ["30 km/l", "25 km/l", "27 km/l"],
    },
    {
      label: "Price",
      values: ["₹2.9 Lakh", "₹3.1 Lakh", "₹3.5 Lakh"],
    },
  ],
};

const VehicleComparison = () => {
  return (
    <SectionWrapper className="!bg-white !border-0">
      {/* Heading */}
      <div className="text-center mb-4 lg:mb-10">
        <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold">
          Comparison with Competitors
        </h2>
        <div className="w-24 h-1 bg-red-500 mx-auto mt-2 rounded"></div>
      </div>

      {/* Top Content Box */}
      <div className="grid md:grid-cols-2 gap-4 md:gap-8 items-center mb-4 sm:mb-6 md:mb-12">
        {/* Content */}
        <div>
          <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold mb-3">
            Why Compare Before You Buy?
          </h3>
          <p className="text-gray-600 leading-relaxed max-sm:text-xs max-lg:text-sm">
            Comparison gives you clarity in choosing the perfect ride. It helps
            identify strengths and weaknesses of each bike in terms of{" "}
            <strong>engine, performance, features, mileage, and pricing</strong>.
            Let’s see how the BMW G310R performs against its rivals.
          </p>
        </div>
        {/* Image */}
        <div className="flex justify-center">
          <img
            src="/assets/ic_blog/demo-img.png"
            alt="BMW Bike"
            className="rounded-xl shadow-lg w-[90%] max-h-[350px] object-cover"
          />
        </div>
      </div>

      {/* ✅ Comparison Table */}
      <div className="overflow-x-auto rounded-lg shadow-md border border-gray-200">
        <table className="w-full min-w-[600px] border-collapse table-fixed text-left">
          <thead>
            <tr className="bg-gray-100 text-gray-800">
              <th className="p-2 sm:p-4 text-xs sm:text-sm font-semibold w-[25%]">Features</th>
              {comparisonData.competitors.map((comp, index) => (
                <th
                  key={index}
                  className={`p-2 sm:p-4 text-xs sm:text-sm font-semibold w-[25%] ${
                    index === 0 ? "text-primary" : ""
                  }`}
                >
                  {comp}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y">
            {comparisonData.features.map((feature, rowIndex) => (
              <tr
                key={rowIndex}
                className={`!border-b-0 ${
                  rowIndex % 2 === 0 ? "bg-white" : "bg-gray-50"
                } hover:bg-gray-100 transition`}
              >
                <td className="p-2 sm:p-4 max-sm:text-xs font-medium w-[25%]">{feature.label}</td>
                {feature.values.map((val, colIndex) => (
                  <td
                    key={colIndex}
                    className={`p-2 max-sm:text-xs sm:p-4 w-[25%] ${
                      colIndex === 0
                        ? "font-semibold text-primary"
                        : "text-gray-700"
                    }`}
                  >
                    {val}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </SectionWrapper>
  );
};

export default VehicleComparison;
