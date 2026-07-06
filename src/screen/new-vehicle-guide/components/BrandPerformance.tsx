"use client";

import { SectionWrapper } from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";
import { FaTools, FaTag, FaCogs, FaStar } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { APP_ROUTES } from "@/shared/constants";
import { brandsData, gradientColors } from "../constants/BrandPerformancedata";

export default function BrandPerformance() {
  const [showAll, setShowAll] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check screen size
  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth < 640); // sm = 640px
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

  // Agar mobile h to hamesha saare brands dikhao
  const visibleBrands = isMobile
    ? brandsData
    : showAll
    ? brandsData
    : brandsData.slice(0, 4);

  return (
    <SectionWrapper className="!bg-blue-50 rounded-2xl my-10">
      {/* Header Section */}
      <div className="text-center place-items-center mb-8 mt-6" id="brands">
        <SectionHeading
          subtitle=""
          showUnderline
          align="center"
          title="Brand Popularity & Performance"
        />
        <div className="bg-white border-l-4 border-primary p-2 md:p-4 text-sm rounded-xl max-w-5xl text-start mt-4 sm:mt-8">
          <ul className="list-disc text-gray-600 font-medium space-y-2 pl-4">
            <li>
              When choosing a new car, it's not just the model or features that
              matter, but also the brand's market value and resale power.
            </li>
            <li>
              Every brand has its own identity — some focus on low maintenance
              and a wide service network, while others emphasize premium looks
              and features.
            </li>
            <li>
              If you know which brands sold the most cars in 2024-25 financial
              Year, which have the largest service networks, and which offer the
              strongest resale value, selecting the right car becomes much
              easier.
            </li>
            <li>
              In this section, you'll get a 2024 performance snapshot of all
              major brands — including Sales, Top Models, Service Network,
              Maintenance Cost, and Brand Identity. This information will help
              you decide which brand is the most reliable and beneficial for
              you.
            </li>
          </ul>
        </div>
      </div>

      {/* Cards Grid / Mobile Scroll */}
      <div
        className={`
                    ${
                      isMobile
                        ? "flex gap-4 overflow-x-auto pb-4 scrollbar-thin scrollbar-thumb-slate-300"
                        : "grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
                    }
                `}
      >
        {visibleBrands.map((brand, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow overflow-hidden flex flex-col hover:shadow-lg transition min-w-[250px] sm:min-w-0"
          >
            {/* Header */}
            <div
              className={`p-2 sm:p-4 text-white relative bg-gradient-to-r ${
                gradientColors[index % gradientColors.length]
              }`}
            >
              <span
                className={`absolute top-3 right-3 text-white text-xs font-semibold px-3 py-1 rounded-full ${brand.tagColor}`}
              >
                {brand.tag}
              </span>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-8 sm:h-10 h-8 sm:w-10 flex items-center justify-center text-white font-bold rounded-lg bg-white/20">
                  {brand.id}
                </div>
                <h2 className="sm:text-lg text-sm font-bold">{brand.name}</h2>
              </div>
              <p className="text-sm opacity-90">{brand.sales}</p>
            </div>

            {/* Body */}
            <div className="sm:p-4 p-2 flex flex-col gap-3 flex-grow">
              <div className="flex items-start gap-2">
                <FaTools className="text-primary mt-1" />
                <div>
                  <h4 className="text-xs text-gray-500">Service Network</h4>
                  <p className="text-sm text-gray-800">{brand.service}</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <FaTag className="text-primary mt-1" />
                <div>
                  <h4 className="text-xs text-gray-500">Identity</h4>
                  <p className="text-sm text-gray-800">{brand.identity}</p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <FaCogs className="text-primary mt-1" />
                <div>
                  <h4 className="text-xs text-gray-500">Maintenance</h4>
                  <p>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${brand.maintenanceColor}`}
                    >
                      {brand.maintenance}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2">
                <FaStar className="text-primary mt-1" />
                <div>
                  <h4 className="text-xs">
                    Top Models{" "}
                    <span className="underline">
                      (For Full Details Click on this Vehicle Name)
                    </span>
                  </h4>
                  <div className="flex flex-nowrap justify-between overflow-auto gap-2 mb-2 mt-3">
                    {brand.topModels.map((model, i) => (
                      <Link
                        key={i}
                        href={APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(
                          model.categoryName,
                          model.slug
                        )}
                        className="group flex items-center gap-2 text-primary text-base px-2 py-1 rounded-full relative transition"
                      >
                        <span className="underline decoration-dashed group-hover:decoration-solid underline-offset-2 font-semibold transition-all duration-200">
                          {model.name}
                        </span>
                        <FiArrowUpRight className="text-[14px] opacity-70 group-hover:opacity-100 transition-opacity duration-200" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* View More Button (Only Desktop/Tablet) */}
      {!isMobile && brandsData.length > 4 && (
        <div className="text-center mt-6">
          <button
            onClick={() => setShowAll(!showAll)}
            className="px-6 py-2 bg-primary text-white rounded-full font-medium hover:bg-primary-dark transition"
          >
            {showAll ? "Show Less" : "View More"}
          </button>
        </div>
      )}
    </SectionWrapper>
  );
}
