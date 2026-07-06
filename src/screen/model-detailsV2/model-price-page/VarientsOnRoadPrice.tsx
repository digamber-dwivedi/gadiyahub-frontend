"use client";
import React, { useState } from "react";
import { IoIosArrowForward } from "react-icons/io";
import { PiCalculatorLight } from "react-icons/pi";
import { TiCalculator } from "react-icons/ti";

// ✅ NEW: Props add kiye (NO UI IMPACT)
interface Props {
  commonTab?: "all" | "automatic" | "manual";
  fuelTab?: "all" | "petrol" | "diesel";
}

// Types
interface PriceBreakdown {
  onRoad: number;
  exShowroom: number;
  rto: number;
  insurance: number;
  statutory: number;
  emi: number;
}

interface Variant {
  id: string;
  name: string;
  fuel: string;
  price: PriceBreakdown;
}

// Data (UNCHANGED)
const variants: Variant[] = [
  {
    id: "smart-petrol",
    name: "Smart",
    fuel: "Petrol",
    price: {
      onRoad: 821140,
      exShowroom: 731890,
      rto: 58551,
      insurance: 28599,
      statutory: 2100,
      emi: 23846,
    },
  },
  {
    id: "smart-diesel",
    name: "Smart",
    fuel: "Diesel",
    price: {
      onRoad: 871140,
      exShowroom: 771890,
      rto: 60551,
      insurance: 30599,
      statutory: 2100,
      emi: 25846,
    },
  },
  {
    id: "pure-petrol",
    name: "Pure",
    fuel: "Petrol",
    price: {
      onRoad: 1021140,
      exShowroom: 931890,
      rto: 68551,
      insurance: 38599,
      statutory: 2100,
      emi: 30846,
    },
  },
  {
    id: "pure-diesel",
    name: "Pure",
    fuel: "Diesel",
    price: {
      onRoad: 1071140,
      exShowroom: 981890,
      rto: 70551,
      insurance: 40599,
      statutory: 2100,
      emi: 32846,
    },
  },
  {
    id: "creative-petrol",
    name: "Creative",
    fuel: "Petrol",
    price: {
      onRoad: 1121140,
      exShowroom: 1031890,
      rto: 72551,
      insurance: 42599,
      statutory: 2100,
      emi: 34846,
    },
  },
  {
    id: "creative-diesel",
    name: "Creative",
    fuel: "Diesel",
    price: {
      onRoad: 1171140,
      exShowroom: 1081890,
      rto: 74551,
      insurance: 44599,
      statutory: 2100,
      emi: 36846,
    },
  },
];

// ✅ NEW: Transmission mapping (NO CHANGE IN DATA)
const transmissionMap: Record<string, "manual" | "automatic"> = {
  "smart-petrol": "manual",
  "smart-diesel": "manual",
  "pure-petrol": "manual",
  "pure-diesel": "manual",
  "creative-petrol": "automatic",
  "creative-diesel": "automatic",
};

// Helper
const formatINR = (num: number) => `₹${num.toLocaleString("en-IN")}`;

// Main Component
const VarientsOnRoadPrice = ({ commonTab = "all", fuelTab = "all" }: Props) => {
  const [openId, setOpenId] = useState<string | null>("smart-petrol");

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  // ✅ NEW: FILTER LOGIC (UI untouched)
  const filteredVariants = variants.filter((variant) => {
    const fuelMatch =
      fuelTab === "all" || variant.fuel.toLowerCase() === fuelTab.toLowerCase();

    const transmission = transmissionMap[variant.id];

    const transmissionMatch = commonTab === "all" || transmission === commonTab;

    return fuelMatch && transmissionMatch;
  });

  return (
    <div className="max-w-[1024px] w-full space-y-4 ">
      {/* filteredVariants.map */}
      {filteredVariants.map((variant) => (
        <VariantCard
          key={variant.id}
          variant={variant}
          isOpen={openId === variant.id}
          onToggle={() => toggle(variant.id)}
        />
      ))}
    </div>
  );
};

// Price Content
const PriceContent = ({ data }: { data: PriceBreakdown }) => (
  <div className="mt-4 space-y-3 sm:font-semibold text-black text-sm sm:text-base">
    <Row label="On-road price" value={formatINR(data.onRoad)} bold />
    <Row label="Ex-Showroom" value={formatINR(data.exShowroom)} />
    <Row label="RTO" value={formatINR(data.rto)} />
    <Row label="Insurance" value={formatINR(data.insurance)} />
    <Row label="Statutory Fees" value={formatINR(data.statutory)} />

    <div className="border-t border-[#E1E8ED] pt-3 flex justify-between items-center">
      <p className="font-normal text-[#6C6354]">
        Get EMI{" "}
        <span className="text-black font-semibold">
          : {formatINR(data.emi)}/Mo
        </span>
      </p>
      <button className="bg-[#E8EEF5] px-1 sm:px-3 py-1.5 rounded sm:rounded-md text-xs font-normal cursor-pointer inline-flex items-center gap-1">
        Calculate EMI{" "}
        <span>
          <PiCalculatorLight className=" text-base sm:text-lg md:text-xl" />
        </span>
      </button>
    </div>
  </div>
);

// Row (UNCHANGED)
const Row = ({
  label,
  value,
  bold,
}: {
  label: string;
  value: string;
  bold?: boolean;
}) => (
  <div className="flex justify-between items-center gap-4">
    <p className="text-[#6C6354] text-sm sm:text-base whitespace-nowrap">
      {label}
    </p>

    <h5
      className={`whitespace-nowrap ${bold ? "font-semibold text-black" : ""}`}
    >
      {value}
    </h5>
  </div>
);

// Variant Card (UNCHANGED)
const VariantCard = ({
  variant,
  isOpen,
  onToggle,
}: {
  variant: Variant;
  isOpen: boolean;
  onToggle: () => void;
}) => {
  return (
    <div
      className={`rounded-lg sm:rounded-xl py-2 px-[10px] sm:p-3 md:px-4 md:py-3 ${
        isOpen
          ? "bg-white drop-shadow-lg transition-all duration-300"
          : "bg-[#E8EEF5]"
      }`}
    >
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={onToggle}
      >
        <h4 className="text-base sm:font-medium leading-[150%]">
          {variant.name} ({variant.fuel})
        </h4>

        <div className="flex items-center gap-3">
          {!isOpen && (
            <div className="text-right">
              <h3 className="text-primary text-base md:text-lg  font-semibold">
                {formatINR(variant.price.onRoad)}
              </h3>
              <p className="text-xs sm:text-sm text-gray-600">On-road price</p>
            </div>
          )}

          <span
            className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
          >
            <IoIosArrowForward className="rotate-90 text-base md:text-lg" />
          </span>
        </div>
      </div>

      {isOpen && <PriceContent data={variant.price} />}
    </div>
  );
};

export default VarientsOnRoadPrice;
