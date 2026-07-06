"use client";

import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import {
  EngineIcon,
  FitnessIcon,
  FuelIcon,
  GrossWtIcon,
  InsuranceIcon,
  MfgDateIcon,
  OwnerIcon,
  RTOIcon,
  SeatingIcon,
  VehicleIcon,
} from "@/components/icons/Icon";
import { overviewData } from "@/components/mapping/Helper";

type OverviewItemType = {
  id: number;
  label: string;
  value: string;
  icon: string;
};

const OverviewSection = () => {
  const [open, setOpen] = useState(true);

  // ✅ ICON MAPPING (UNCHANGED)
  const iconMap: Record<string, React.ReactNode> = {
    mfg: <MfgDateIcon />,
    car: <VehicleIcon />,
    rto: <RTOIcon />,
    fuel: <FuelIcon />,
    owner: <OwnerIcon />,
    seat: <SeatingIcon />,
    engine: <EngineIcon />,
    gross: <GrossWtIcon />,
    insurance: <InsuranceIcon />,
    fitness: <FitnessIcon />,
  };

  return (
    <section
      id="overview"
      className="w-full max-w-[768px] bg-white rounded-xl drop-shadow-[0_4px_8px_rgba(0,0,0,0.2)] py-5 md:py-6 px-6 md:px-8 lg:px-10"
    >
      {/* Header */}
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={() => setOpen(!open)}
      >
        <h3 className="text-xl md:text-2xl xl:text-[32px] font-semibold">
          Car overview
        </h3>

        <FaChevronDown
          className={`transition-transform duration-300 ${
            open ? "rotate-180" : "rotate-0"
          }`}
        />
      </div>

      {/* Accordion */}
      <div
        className={`
          overflow-hidden transition-all duration-300 ease-in-out
          ${open ? "max-h-[500px] opacity-100 mt-4" : "max-h-0 opacity-0"}
        `}
      >
        <div className="grid grid-cols-2 sm:grid-cols-4 max-sm:gap-x-20 gap-y-3">
          {overviewData.map((item: OverviewItemType, index: number) => {
            const isLastRow =
              index >= overviewData.length - (overviewData.length % 4 || 4);

            return (
              <div
                key={item.id}
                className={`
                  flex gap-[6px] md:gap-2 xl:gap-[10px] 
                  py-2 sm:py-4
                  border-[#E8EEF5]
                  ${!isLastRow ? "sm:border-b" : ""}
                `}
              >
                {/* ✅ ONLY FIX APPLIED HERE */}
                <span>{iconMap[item.icon.trim()] || null}</span>

                <div className="flex flex-col gap-1">
                  <p className="text-[13px] text-[#6C6354]">{item.label}</p>
                  <h5 className="text-sm font-medium">{item.value}</h5>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default OverviewSection;
