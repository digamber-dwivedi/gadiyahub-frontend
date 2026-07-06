"use client";

import React, { ComponentType } from "react";
import { Car, Shield, Armchair, Tv, Star, CheckCircle } from "lucide-react";
import Link from "next/link";
import { IoIosArrowDroprightCircle } from "react-icons/io";
import type {
  ModelDetailUIModel,
  ModelSpecificationSection,
} from "../data/types";

// ================= TYPES =================
type ColorType = "blue" | "green" | "purple" | "orange" | "yellow";

interface SectionItem {
  label: string;
  value: string | null;
}

interface Section {
  title: string;
  subtitle: string;
  count: number;
  color: ColorType;
  icon: ComponentType<{ size?: number; className?: string }>;
  items: SectionItem[];
}

type Props = {
  data?: ModelDetailUIModel | null;
  isLoading?: boolean;
};

// ================= COLOR MAP =================
const colorMap: Record<
  ColorType,
  {
    badge: string;
    iconBg: string;
    iconColor: string;
  }
> = {
  blue: {
    badge: "bg-blue-100 text-blue-600",
    iconBg: "bg-blue-100",
    iconColor: "text-blue-600",
  },
  green: {
    badge: "bg-green-100 text-green-600",
    iconBg: "bg-green-100",
    iconColor: "text-green-600",
  },
  purple: {
    badge: "bg-purple-100 text-purple-600",
    iconBg: "bg-purple-100",
    iconColor: "text-purple-600",
  },
  orange: {
    badge: "bg-orange-100 text-orange-600",
    iconBg: "bg-orange-100",
    iconColor: "text-orange-600",
  },
  yellow: {
    badge: "bg-yellow-100 text-yellow-600",
    iconBg: "bg-yellow-100",
    iconColor: "text-yellow-600",
  },
};

// ================= META =================
const getSectionMeta = (
  section: ModelSpecificationSection,
  index: number,
): Pick<Section, "subtitle" | "color" | "icon"> => {
  const title = section.title.toLowerCase();

  if (title.includes("safety")) {
    return {
      subtitle: "Protection & Assistance",
      color: "green",
      icon: Shield,
    };
  }

  if (title.includes("interior")) {
    return {
      subtitle: "Comfort & Convenience",
      color: "purple",
      icon: Armchair,
    };
  }

  if (title.includes("exterior")) {
    return { subtitle: "Design & Utility", color: "blue", icon: Car };
  }

  if (title.includes("entertainment") || title.includes("infotainment")) {
    return { subtitle: "Media & Connectivity", color: "orange", icon: Tv };
  }

  const colors: ColorType[] = ["blue", "green", "purple", "orange", "yellow"];
  return {
    subtitle: "Key Highlights",
    color: colors[index % colors.length],
    icon: Star,
  };
};

// ================= MAPPER =================
const mapSectionForDisplay = (
  section: ModelSpecificationSection,
  index: number,
): Section => {
  const meta = getSectionMeta(section, index);

  return {
    title: section.title,
    subtitle: meta.subtitle,
    count: section.count || section.items.length,
    color: meta.color,
    icon: meta.icon,

    // ✅ KEEP OBJECT FORMAT
    items: section.items.slice(0, 4).map((item) => ({
      label: item.label,
      value: item.value && item.value !== "N/A" ? item.value : null,
    })),
  };
};

// ================= COMPONENT =================
export default function ModelSpecification({ data, isLoading = false }: Props) {
  const sections = (data?.specifications || [])
    .filter((s) => s.items && s.items.length > 0)
    .map(mapSectionForDisplay);

  if (!isLoading && sections.length === 0) return null;

  return (
    <div className="pt-6 xl:pt-8">
      <div className="w-full max-w-6xl bg-white rounded-xl shadow-sm border border-[#E5E7EB] p-2 sm:p-4 xl:p-6">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-lg md:text-2xl font-bold leading-[150%]">
            <span className="text-primary">
              {data?.basicInfo.name || "Vehicle"}
            </span>{" "}
            Key Specifications
          </h2>
        </div>

        {/* Grid */}
        <div className="sm:grid  sm:grid-cols-2 flex overflow-scroll  no-scrollbar  gap-3 sm:gap-4 xl:gap-6 ">
          {(isLoading ? [] : sections).slice(0, 4).map((section, idx) => {
            const Icon = section.icon;

            return (
              <div
                key={idx}
                className="border border-gray-200 rounded-xl p-3 sm:p-4 xl:p-5  gap-4 flex flex-col justify-between max-sm:min-w-[300px] w-full"
              >
                <div className="flex flex-col gap-4">
                  {/* Header */}
                  <div className="flex max-sm:items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-8 sm:w-10 h-8 sm:h-10 flex items-center justify-center rounded-lg ${colorMap[section.color].iconBg}`}
                      >
                        <Icon
                          size={20}
                          className={colorMap[section.color].iconColor}
                        />
                      </div>

                      <div>
                        <h2 className="text-base  sm:text-lg lg:text-xl font-semibold">
                          {section.title}
                        </h2>
                        <p className="text-sm text-[#566166]">
                          {section.subtitle}
                        </p>
                      </div>
                    </div>
                    {/* 
                  <span
                    className={`max-sm:hidden min-w-[58px] text-[10px] sm:text-xs px-2 sm:px-3 py-1 rounded-full font-medium ${colorMap[section.color].badge}`}
                  >
                    
                  </span> */}
                  </div>

                  {/* Items */}
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 lg:gap-4">
                    {section.items.map((item, i) => (
                      <li
                        key={i}
                        className="flex max-sm:items-center gap-2 bg-[#f7f9fa]  rounded-lg px-3 py-2 text-sm "
                      >
                        {/* <CheckCircle
                        size={16}
                        className={colorMap[section.color].iconColor}
                      /> */}

                        <span className="w-full flex max-sm:items-center justify-between sm:flex-col">
                          {/* KEY */}
                          <span className="text-[#9CA3AF] text-xs">
                            {item.label} :
                          </span>

                          {/* VALUE */}
                          {item.value && (
                            <span className="text-[#111827] text-sm sm:text-base  font-semibold">
                              {""}
                              {item.value}
                            </span>
                          )}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                {/* view all items  btn */}
                <div className="flex justify-end">
                  <Link href="/">
                    <button
                      className={`text-primary text-xs font-semibold leading-[150%] cursor-pointer inline-flex items-center gap-2 px-2 sm:px-3 py-1 rounded-full  ${colorMap[section.color].badge}`}
                    >
                      View All {section.count} Items
                    </button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="flex justify-start pt-4 lg:pt-6">
          <Link href="/">
            <button className="text-primary text-sm font-semibold leading-[150%] cursor-pointer inline-flex items-center gap-2">
              View All Key Specifications
              <IoIosArrowDroprightCircle className="text-primary w-4 h-4" />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
