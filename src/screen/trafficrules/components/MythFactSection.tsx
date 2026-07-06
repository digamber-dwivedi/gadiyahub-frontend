import { SectionWrapper } from "@/components/comman";
import React from "react";
import { mythFactData } from "../constant/mythFactData";

const MythFactSection = () => {
  return (
    <SectionWrapper className="!bg-white !border-0">
      <h2 className="text-3xl font-bold text-center mb-2 text-primary">
        🚦 Myth Breakers & Fact Finder
      </h2>
      <p className="text-center text-gray-600 mb-8">
        Road safety is often misunderstood because of common myths. Here are the
        real facts that can save lives.
      </p>

      <div className="space-y-8">
        {mythFactData.map((item) => (
          <div
            key={item.id}
            className="flex flex-col md:flex-row gap-6 items-start"
          >
            {/* Myth */}
            <div className="md:w-1/2 bg-gray-100 p-4 rounded-lg shadow-sm border-l-4 border-[#7978AF]">
              <h4 className="font-semibold text-red-600 mb-2">
                ✖ Myth {item.id}:
              </h4>
              <p className="mb-1">{item.myth}</p>
              <p className="text-sm text-gray-500">{item.mythHindi}</p>
            </div>

            {/* Fact */}
            <div className="md:w-1/2 border-2 border-dashed border-[#7978AF] p-4 rounded-lg shadow-sm">
              <h4 className="font-semibold text-green-600 mb-2 flex items-center gap-1">
                ✅ Fact:
              </h4>
              <p className="mb-1">{item.fact}</p>
              <p className="text-sm text-gray-500">{item.factHindi}</p>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default MythFactSection;
