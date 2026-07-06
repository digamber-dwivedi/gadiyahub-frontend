"use client";
import { SectionWrapper } from "@/components/comman";
import React from "react";
import * as Icons from "react-icons/fa"; // sab fa icons import ho jayenge
import { cards, comparisons } from "../constants/CarCheckList";

const CarChecklist: React.FC = () => {
  return (
    <>
     <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-gray-800 to-gray-300 rounded-full" />
      <SectionWrapper className="mx-auto !bg-white sm:!border-0">
        <header className="text-center mb-4 sm:mb-6 md:mb-10">
          <h1 className="text-base sm:text-lg md:text-2xl lg:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent inline-flex items-center gap-2 sm:gap-3 relative">
            <Icons.FaCar />
            Essential Car Buying Checklist
            <span className="absolute -bottom-2 sm:-bottom-3 left-1/2 transform -translate-x-1/2 w-16 sm:w-20 h-1 bg-primary rounded"></span>
          </h1>
          <p className="text-gray-500 mt-2 sm:mt-3 max-w-xl mx-auto text-xs sm:text-sm md:text-base">
            Everything you need to know before making your car purchase decision
          </p>
        </header>
        {/* Cards */}
        <div className="flex md:grid md:grid-cols-3 gap-4 sm:gap-6 mb-4 sm:mb-6 max-md:overflow-x-auto pb-3 scrollbar-hide">
          {cards.map((card, idx) => {
            const Icon = (Icons as any)[card.icon]; // icon name ko component me convert
            return (
              <div
                key={idx}
                className="w-[260px] sm:w-[300px] md:w-full card shadow hover:shadow-md transition-transform transform hover:-translate-y-2 rounded-lg flex-shrink-0 md:flex-shrink"
              >
                <div
                  className={`bg-gradient-to-r ${card.gradient} text-white p-3 sm:p-5 flex items-center gap-2 sm:gap-3 rounded-t-lg`}
                >
                  <Icon className="text-lg sm:text-xl" />
                  <h2 className="text-sm sm:text-base font-semibold">
                    {card.title}
                  </h2>
                </div>
                <div className="p-4 sm:p-6 text-sm md:text-base">
                  {card.content.text && <p className="mb-3">{card.content.text}</p>}
                  {card.content.list && (
                    <ul className="space-y-2 sm:space-y-3 list-none">
                      {card.content.list.map((item, i) => {
                        const ListIcon = (Icons as any)[item.icon];
                        return (
                          <li key={i} className="flex gap-2 sm:gap-4 items-center">
                            <ListIcon className="text-primary text-sm sm:text-base" />
                            <span>{item.text}</span>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                  {card.content.tip && (
                    <div className="bg-[#fff9e6] border-l-4 border-[#f1c40f] rounded-lg p-3 sm:p-4 mt-4 sm:mt-5 flex items-center gap-2 sm:gap-3">
                      {(() => {
                        const TipIcon = (Icons as any)[card.content.tip!.icon];
                        return <TipIcon className="text-yellow-500 text-base" />;
                      })()}
                      <span>{card.content.tip.text}</span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
        {/* Comparison Section */}
        <div className="bg-white shadow rounded-lg p-3 sm:p-6">
          <h2 className="text-base sm:text-lg md:text-2xl font-semibold text-center mb-4 sm:mb-6 md:mb-8 flex items-center justify-center gap-2 sm:gap-3">
            <Icons.FaBalanceScale /> Key Comparison Points
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {comparisons.map((item, idx) => {
              const CompIcon = (Icons as any)[item.icon];
              return (
                <div
                  key={idx}
                  className="bg-gray-100 p-3 sm:p-5 md:p-6 rounded-lg text-center hover:scale-105 transform transition-transform text-xs sm:text-sm md:text-base"
                >
                  <CompIcon className="text-primary text-lg md:text-2xl mb-2 mx-auto" />
                  <h3 className="font-semibold mb-1 sm:mb-2">{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </SectionWrapper>
    </>
  );
};

export default CarChecklist;
