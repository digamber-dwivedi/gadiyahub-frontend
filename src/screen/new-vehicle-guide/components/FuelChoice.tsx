"use client";

import { SectionWrapper } from "@/components/comman";
import Link from "next/link";
import { APP_ROUTES } from "@/shared/constants";
import { FiArrowUpRight } from "react-icons/fi";
import { fuelOptions } from "../constants/FuelChoicedata";

export default function FuelChoice() {
  return (
    <>
      <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-gray-800 to-gray-300 rounded-full" />
      <SectionWrapper className="!border-0 !bg-white my-8 sm:my-10">
        <div id="fuel" />
        <div className="flex flex-col items-center">
          <div className="flex flex-col justify-center max-w-max mb-2 sm:mb-3">
            <h2 className="text-lg sm:text-2xl md:text-3xl font-bold text-center mb-1 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              ⛽ Monthly Running & Fuel Choice
            </h2>
            <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-primary to-gray-300 rounded-full" />
          </div>
          <p className="text-sm text-center text-gray-600 mb-6 sm:mb-10">
            Your monthly driving distance helps decide the most suitable fuel
            type. Here’s a detailed guide with car suggestions and tips:
          </p>
        </div>
        {/* Cards Wrapper */}
        <div className="flex items-start gap-3 overflow-x-auto sm:overflow-visible sm:grid sm:grid-cols-2 lg:grid-cols-3 no-scrollbar">
          {fuelOptions.map((item, index) => {
            const Icon = item.iconshow; // ✅ icon reference ko local component banaya
            return (
              <div
                key={index}
                className="w-[82%] h-full sm:w-auto flex-shrink-0 rounded-xl overflow-hidden shadow border border-gray-200 bg-white flex flex-col"
              >
                {/* Header */}
                <div
                  className={`bg-gradient-to-r ${item.headerColor} text-white p-2 sm:p-4 text-center`}
                >
                  <h3 className="text-sm sm:text-lg font-semibold">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm">{item.range}</p>
                </div>
                {/* Content */}
                <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2 sm:mb-3">
                      {/* ✅ yaha correct variable use kiya */}
                      <Icon className="text-xl sm:text-2xl" />
                      <h4 className="font-bold text-primary text-sm sm:text-lg">
                        {item.fuelType}
                      </h4>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-600 mb-2 sm:mb-4">
                      {item.description}
                    </p>
                    <div className="border-t border-gray-300 mb-2 sm:mb-4">
                      <p className="py-1 sm:py-2 border-b border-dashed border-gray-300 text-xs sm:text-sm">
                        Ideal Cars:
                      </p>
                    </div>
                    {/* Dynamic Categories */}
                    {item.categories.map((cat, catIdx) => (
                      <div key={catIdx} className="mb-4">
                        <p className="font-medium text-gray-700 mb-1 sm:mb-2 text-sm">
                          {cat.type}:
                        </p>
                        <div className="flex flex-wrap justify-between gap-2">
                          {cat.cars.map((car, idx) => (
                            <Link
                              key={idx}
                              href={APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(
                                car.categoryName,
                                car.slug
                              )}
                              className="group flex items-center gap-2 text-primary text-sm px-2 py-1 rounded-full relative transition"
                            >
                              <span className="underline decoration-dashed group-hover:decoration-solid underline-offset-2 font-semibold transition-all duration-200">
                                {car.name}
                              </span>
                              <FiArrowUpRight className="text-sm opacity-70 group-hover:opacity-100" />
                            </Link>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* Extra Note */}
                  <p className="text-[10px] sm:text-xs text-gray-500 italic mt-2">
                    👉 You can also visit this vehicle for more details.
                  </p>
                  {/* Tips */}
                  <div className="mt-3 sm:mt-6 p-2 sm:p-3 bg-red-50 border-l-4 border-red-500 rounded">
                    <p className="font-semibold text-red-700 mb-1 sm:mb-2 text-xs sm:text-sm">
                      💡 Tips:
                    </p>
                    <ul className="list-disc pl-4 text-sm text-gray-700 space-y-1">
                      {item.tips.map((tip, idx) => (
                        <li key={idx}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </SectionWrapper>
    </>
  );
}
