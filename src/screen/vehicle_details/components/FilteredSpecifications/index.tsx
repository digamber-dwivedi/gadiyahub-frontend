"use client";
import React, { JSX, useState } from "react";
import { SpecificationItem } from "@/types";
import {
  FiSun,
  FiHeadphones,
  FiShield,
  FiSettings,
  FiStar,
  FiChevronDown,
  FiChevronUp,
  FiCheck,
} from "react-icons/fi";
import { SectionWrapper } from "@/components/comman";
import Skeleton from "./Skeleton";

// Allowed fields with icons
const ALLOWED_FIELDS: Record<string, { items: string[]; icon: JSX.Element }> = {
  Exterior: {
    items: [
      "Sun Roof",
      "Automatic Headlamps",
      "Alloy Wheel",
      "Rear Window Defogger",
      "Adjustable Headlights",
      "Follow Me Home Handlamps",
    ],
    icon: <FiSun className="text-amber-500" />,
  },
  Safety: {
    items: [
      "Child Safety Lock",
      "Center Lock",
      "Number Of Airbags",
      "Speed Alert",
      "Speed Sensing Auto Door Lock",
      "Rear Camera",
    ],
    icon: <FiShield className="text-blue-500" />,
  },
  Interior: {
    items: [
      "Engine Start/Stop Button",
      "Rear Seat Center Arm Rest",
      "Adjustable Headrest",
      "Electric Adjustable Seat",
      "Automatic Climate Control",
      "KeyLess Entry",
      "Voice Commands",
    ],
    icon: <FiSettings className="text-purple-500" />,
  },
  Entertainment: {
    items: [
      "Touch Screen Size",
      "Bluetooth",
      "Wireless Phone Charging",
      "Android Auto",
      "Apple Car Play",
    ],
    icon: <FiHeadphones className="text-green-500" />,
  },
  "Advance Feature": {
    items: ["Over Speed Alert", "Additional Features"],
    icon: <FiStar className="text-red-500" />,
  },
};

// Filter specifications
function filterSpecifications(specs: SpecificationItem[]) {
  return specs.filter((item) => {
    const category = ALLOWED_FIELDS[item.attributeName?.trim()];
    if (!category) return false;
    return (
      category.items.includes(item.subAttributeName?.trim()) &&
      item.value &&
      item.value !== ""
    );
  });
}

// ✅ Component with accordion behavior
const FilteredSpecifications = ({
  specs,
  isLoading,
}: {
  specs: SpecificationItem[];
  isLoading?: boolean;
}) => {
  if (isLoading) {
    return <Skeleton />;
  }

  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const filteredSpecs = filterSpecifications(specs);

  const groupedSpecs = filteredSpecs.reduce((acc, spec) => {
    const category = spec.attributeName.trim();
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(spec);
    return acc;
  }, {} as Record<string, SpecificationItem[]>);

  const toggleCategory = (category: string) => {
    setExpandedCategory((prev) => (prev === category ? null : category));
  };

  if (!filteredSpecs.length) return null;

  return (
    <SectionWrapper className="!bg-white rounded-2xl mb-6 border border-gray-200">
      <h2 className="text-lg md:text-xl font-bold mb-6 text-primary flex items-center">
        <FiStar className="mr-2 text-amber-500" />
        Key Features
      </h2>

      <div className="space-y-4">
        {Object.entries(groupedSpecs).map(([category, categorySpecs]) => (
          <div
            key={category}
            className="border border-gray-200 rounded-xl overflow-hidden"
          >
            <button
              className="w-full p-3 bg-gray-50 flex justify-between items-center hover:bg-gray-100 transition-colors"
              onClick={() => toggleCategory(category)}
            >
              <div className="flex items-center">
                <span className="mr-3">{ALLOWED_FIELDS[category]?.icon}</span>
                <span className="font-semibold text-gray-800 max-sm:text-sm">
                  {category}
                </span>
                <span className="ml-2 text-xs sm:text-sm text-gray-500 bg-gray-200 rounded-full px-2 py-1">
                  {categorySpecs.length}
                </span>
              </div>
              {expandedCategory === category ? (
                <FiChevronUp className="text-gray-500" />
              ) : (
                <FiChevronDown className="text-gray-500" />
              )}
            </button>

            <div
              className={`overflow-auto transition-all duration-300 ${
                expandedCategory === category ? "max-h-96" : "max-h-0"
              }`}
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-4 p-2 sm:p-4">
                {categorySpecs.map((spec, idx) => (
                  <div key={idx} className="flex items-start py-2">
                    <FiCheck className="mt-1 mr-3 text-green-500 flex-shrink-0" />
                    <div className="flex-1">
                      <div className="text-gray-600 font-medium max-sm:text-xs">
                        {spec.subAttributeName}
                      </div>
                      <div className="text-gray-800 font-semibold max-sm:text-xs">
                        {spec.value}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default FilteredSpecifications;
