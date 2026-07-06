"use client";

import { useState } from "react";
import { FaHandshake, FaHeadset } from "react-icons/fa";
import { BiCheck } from "react-icons/bi";

export default function SellOption() {
  const [selected, setSelected] = useState<"dealer" | "customer">("customer");

  const Card = ({
    type,
    title,
    subtitle,
    icon,
    points,
  }: any) => {
    const active = selected === type;

    return (
      <div
        onClick={() => setSelected(type)}
        className={`cursor-pointer rounded-2xl border-2 p-6 w-full transition-all duration-300
        ${active ? "border-primary shadow-lg bg-blue-50" : "border-gray-300 bg-white"}
        hover:shadow-md`}
      >
        {/* Top Row */}
        <div className="flex items-center gap-3 mb-4">
          {/* Checkbox */}
          <div
            className={`w-6 h-6 flex items-center justify-center rounded-md border-2 transition-all
            ${active ? "bg-primary border-primary" : "border-gray-400"}`}
          >
            {active && <BiCheck className="text-white text-xl" />}
          </div>

          {/* Title */}
          <div className="flex items-center gap-2 text-xl font-semibold text-primary">
            {icon}
            {title}
          </div>
        </div>

        {/* Subtitle Badge */}
        <div className="inline-block bg-primary text-white px-6 py-2 font-medium rounded-full text-sm mb-5">
          {subtitle}
        </div>

        <hr className="mb-4 border-gray-300" />

        {/* Points */}
        <div className="text-start">
          <h3 className="font-semibold text-[20px] text-primary mb-2">
            Why {type === "dealer" ? "Dealer?" : "Customer?"}
          </h3>
          <ul className="text-primary  space-y-1 text-[16px]">
            {points.map((p: string, i: number) => (
              <li key={i}>• {p}</li>
            ))}
          </ul>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-4 pt-6 pb-0">
      
      {/* Heading */}
      <h2 className="text-center text-2xl md:text-3xl font-semibold mb-8 bg-gradient-to-r from-[#6366F1] to-[#EC4899] text-transparent bg-clip-text">
        Where would you like to sell your vehicle?
      </h2>

      {/* Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        
        <Card
          type="dealer"
          title="Sell to Dealer"
          subtitle="Within 24 Hours"
          icon={<FaHandshake />}
          points={[
            "Quick vehicle pickup",
            "Instant payment transfer",
            "No documentation hassle",
            "Verified & trusted dealers",
          ]}
        />

        <Card
          type="customer"
          title="Sell to Customer"
          subtitle="Upto 7 Days"
          icon={<FaHeadset />}
          points={[
            "Get better resale value",
            "Full control of deal",
            "Direct communication",
            "Reach thousands of buyers",
          ]}
        />
      </div>
    </div>
  );
}