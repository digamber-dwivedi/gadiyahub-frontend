"use client";
import React, { useState } from "react";
import { CompareData } from "@/types";
import { FaChevronDown, FaBan, FaCheck } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";
import { CompareVariant } from "@/api-client/new-vehicle/compare-model/types";

interface VehicleSpecsAccordionProps {
  compareData?: CompareVariant;
  parsedIds: string[];
}

type MergedSpecs = {
  [attributeName: string]: {
    attributeId: number;
    subAttributes: {
      [subAttributeName: string]: (string | null)[];
    };
  };
};

const VehicleSpecsAccordion: React.FC<VehicleSpecsAccordionProps> = ({
  compareData,
  parsedIds,
}) => {
  const [activeFeatureIndex, setActiveFeatureIndex] = useState<number | null>(
    0
  );
  const vehicles = compareData?.vehicles || [];

  const mergedSpecifications: MergedSpecs = {};

  parsedIds.forEach((variantSlug, index) => {
    const vehicle = vehicles.find((v) => v.slug === variantSlug);
    if (!vehicle) return;

    vehicle.spefications?.forEach((spec) => {
      if (!mergedSpecifications[spec.attributeName]) {
        mergedSpecifications[spec.attributeName] = {
          attributeId: spec.attributeId,
          subAttributes: {},
        };
      }

      if (
        !mergedSpecifications[spec.attributeName].subAttributes[
          spec.subAttributeName
        ]
      ) {
        mergedSpecifications[spec.attributeName].subAttributes[
          spec.subAttributeName
        ] = Array(parsedIds.length).fill(null);
      }

      mergedSpecifications[spec.attributeName].subAttributes[
        spec.subAttributeName
      ][index] = spec.value || null;
    });
  });

  const toggleSection = (index: number) => {
    setActiveFeatureIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  // Sort the attribute sections by attributeId
  const sortedSections = Object.entries(mergedSpecifications)
    .sort((a, b) => a[1].attributeId - b[1].attributeId)
    .filter(([, value]) =>
      Object.values(value.subAttributes).some((values) =>
        values.some((v) => v != null && v !== "")
      )
    );
  const buildHeading = () => {
    const names = vehicles.map((v) => v?.modelName?.trim()).filter(Boolean);

    if (names.length === 0) return "Compare Vehicles";

    return names.join(" Vs ");
  };
  return (
    <div className="space-y-5 pt-5 ">
      <h1 className="text-lg sm:text-xl font-bold text-gray-900 my-3">
        {buildHeading() + " Comparison"}
      </h1>
      {sortedSections.map(([attributeName, { subAttributes }], idx) => (
        <div
          key={attributeName}
          className={`border-2 bg-base-100 rounded-box transition-shadow duration-500 overflow-hidden ${
            activeFeatureIndex === idx ? "border-primary" : "border-gray-200"
          }`}
        >
          {/* Accordion Header */}
          <button
            onClick={() => toggleSection(idx)}
            className={`w-full flex justify-between items-center p-3 text-left text-xs md:text-sm focus:outline-none transition-colors duration-300 ${
              activeFeatureIndex === idx
                ? "bg-primary text-white"
                : "text-gray-800 bg-gray-50"
            }`}
          >
            <span
              className={`${
                activeFeatureIndex === idx ? "font-semibold" : "font-medium"
              }`}
            >
              {attributeName}
            </span>
            <FaChevronDown
              className={`text-sm transition-transform duration-300 ${
                activeFeatureIndex === idx ? "rotate-180" : "rotate-0"
              }`}
            />
          </button>

          {/* Accordion Content */}
          <div
            className={`transition-all duration-300 ease-in-out overflow-auto no-scrollbar ${
              activeFeatureIndex === idx
                ? "max-h-[800px] opacity-100"
                : "max-h-0 opacity-0"
            }`}
          >
            <div className="overflow-x-auto">
              <div
                className="grid text-xs md:text-sm"
                style={{
                  gridTemplateColumns: `repeat(${
                    parsedIds.length + 1
                  }, minmax(120px, 1fr))`,
                }}
              >
                {/* Table Header */}
                <div className="bg-gray-100 font-semibold border-r border-white px-3 py-2">
                  Feature
                </div>
                {parsedIds.map((slug) => {
                  const vehicle = vehicles.find((v) => v.slug === slug);
                  return (
                    <div
                      key={slug}
                      className="bg-gray-100 text-center font-semibold border-r border-white px-3 py-2 last:border-r-0"
                    >
                      {vehicle?.variantName || "N/A"}
                    </div>
                  );
                })}

                {/* Table Rows */}
                {Object.entries(subAttributes)
                  .filter(([, values]) =>
                    values.some((v) => v != null && v !== "")
                  )
                  .map(([subAttr, values], rowIdx) => (
                    <React.Fragment key={rowIdx}>
                      <div className="border-t border-b border-gray-200 font-medium border-r px-3 py-2">
                        {subAttr}
                      </div>
                      {values.map((val, colIdx) => (
                        <div
                          key={colIdx}
                          className="border-t border-b border-gray-200 border-r px-3 py-2 last:border-r-0"
                        >
                          {val == null || val === "" ? (
                            <FaBan
                              className="inline-block text-gray-400 text-sm"
                              title="Not Available"
                            />
                          ) : val.toLowerCase() === "yes" ? (
                            <FaCheck
                              className="inline-block text-green-500 text-sm"
                              title="Yes"
                            />
                          ) : val.toLowerCase() === "no" ? (
                            <FaTimes
                              className="inline-block text-red-500 text-sm"
                              title="No"
                            />
                          ) : (
                            val
                          )}
                        </div>
                      ))}
                    </React.Fragment>
                  ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default VehicleSpecsAccordion;
