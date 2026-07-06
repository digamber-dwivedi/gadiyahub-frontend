import { SectionWrapper } from "@/components/comman";
import React from "react";
import { milestoneData } from "../constant/milestoneData";

const MilestoneSection = () => {
  return (
    <SectionWrapper className="!bg-white !border-0 place-items-center">
      <h2 className="text-2xl font-bold text-center mb-2">
        🎯 Milestone Colors and Their Meanings
      </h2>
      <p className="text-center text-gray-600 mb-8">
        Milestones on roads are not just distance markers – their colors show
        the type of road you are traveling on.
      </p>

      <div className="space-y-10 max-w-7xl">
        {milestoneData.map((item, index) => {
          const isEven = index % 2 === 0;
          return (
            <div
              key={item.id}
              className={`flex flex-col pt-4 border-t-2 border-primary md:flex-row items-center ${
                isEven ? "md:flex-row" : "md:flex-row-reverse"
              } space-y-4 md:space-y-0 md:space-x-8 md:space-x-reverse-6`}
            >
              {/* Milestone Image */}
              <div className="flex-shrink-0 mx-6">
                <div
                  style={{ backgroundColor: item.color }}
                  className="w-40 h-35 rounded-t-full border border-gray-300"
                />
                <div className="w-40 h-34 bg-white border border-gray-300 flex flex-col items-center justify-center text-lg font-bold">
                  {item.distance}
                </div>
              </div>

              {/* Text Content */}
              <div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-700 mb-2">{item.description}</p>
                <p className="text-gray-500 text-sm border-t border-gray-400 pt-4">
                  {item.descriptionHindi}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
};

export default MilestoneSection;
