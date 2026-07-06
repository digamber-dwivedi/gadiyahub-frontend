import { SectionWrapper } from "@/components/comman";
import React from "react";
import { FaArrowTrendUp } from "react-icons/fa6";
import { FaCheckCircle, FaInfoCircle } from "react-icons/fa";
import { brands, points, tips } from "../constants/ResellValue";
import Link from "next/link";
import { APP_ROUTES } from "@/shared/constants";
import { FiArrowUpRight } from "react-icons/fi";

const ResellValue = () => {
  return (
    <div className="sm:my-10 rounded-2xl" id="resale">
      <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-gray-800 to-gray-300 rounded-full" />
      {/* --------- Section 1 --------- */}
      <SectionWrapper className="bg-white rounded-2xl !border-0">
        <div className="flex items-center flex-col gap-2">
          <div className="inline-block mx-auto relative">
            <h2 className="text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold text-center mb-1 md:mb-3 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              🚘 Car Resale Value Guide
            </h2>
            <span className="absolute -bottom-2 sm:-bottom-3 left-1/2 transform -translate-x-1/2 w-16 sm:w-20 h-1 bg-primary rounded"></span>
          </div>
          <p className="text-center text-gray-600 mb-3 md:mb-10 text-sm md:text-base">
            Maximize your investment by understanding how resale value works and
            which cars hold their value best
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-10 items-center mx-auto">
          <div>
            <div className="inline-block">
              <h2 className="text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold text-primary mb-1 md:mb-3">
                What is Resale Value ?
              </h2>
              <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-primary to-gray-300 rounded-full" />
            </div>
            <p className="text-gray-700 mb-1 md:mb-3 text-sm md:text-base">
              Resale value is the price you get when you sell your car after
              using it for a few years. It depends on several factors:
            </p>

            <ul className="list-disc list-inside space-y-2">
              {points.map((point, index) => (
                <li key={index} className="text-sm md:text-base">
                  <span className="font-semibold text-gray-900">
                    {point.title}:
                  </span>{" "}
                  <span className="text-gray-600">{point.desc}</span>
                </li>
              ))}
            </ul>

            <p className="text-sm text-gray-500 italic mt-4">
              👉 A good resale value means less loss and easier purchase of a
              new car.
            </p>
          </div>

          <div className="max-md:hidden">
            <img
              src="/assets/ic_guide/resell-sec-img.png"
              alt="Car Resale"
              className="rounded-xl w-full"
            />
          </div>
        </div>
      </SectionWrapper>

      {/* --------- Section 2 (Brands Table) --------- */}
      <SectionWrapper className="bg-white !border-0 max-sm:!py-0">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-3 mb-4 sm:mb-6">
            <div className="bg-primary/10 p-3 rounded-full">
              <FaArrowTrendUp className="text-primary" />
            </div>
            <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-primary">
              Which Brands Have the Best Resale Value?
            </h2>
          </div>

          <div className="overflow-x-auto rounded-xl shadow">
            <table className="min-w-full border-collapse text-left text-sm md:text-base">
              <thead>
                <tr className="bg-gradient-to-r from-[#5DABE0] to-[#566675] text-white">
                  <th className="p-3 sm:p-4 font-medium">Brand</th>
                  <th className="p-3 sm:p-4 font-medium">
                    Popular Models (High Resale)
                  </th>
                  <th className="p-3 sm:p-4 font-medium">Why Resale is Good</th>
                </tr>
              </thead>
              <tbody>
                {brands.map((item, index) => (
                  <tr
                    key={index}
                    className="border-b border-[#F1F1F1] last:border-none hover:bg-gray-50"
                  >
                    <td className="p-3 sm:p-4 text-primary font-medium max-md:min-w-[110px]">
                      {item.brand}
                    </td>
                    <td className="p-3 sm:p-4 text-gray-700 flex flex-wrap gap-2 max-md:min-w-[150px]">
                      {item.models.map((model, i) => (
                        <Link
                          key={i}
                          href={APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(
                            model.categoryName,
                            model.slug
                          )}
                          className="group flex items-center gap-1 text-primary text-sm px-2 py-1 rounded-full relative transition"
                        >
                          <span className="underline decoration-dashed group-hover:decoration-solid underline-offset-2 font-semibold transition-all duration-200">
                            {model.name}
                          </span>
                          <FiArrowUpRight className="text-[13px] opacity-70 group-hover:opacity-100 transition-opacity duration-200" />
                        </Link>
                      ))}
                    </td>

                    <td className="p-3 sm:p-4 text-gray-600 max-md:min-w-[160px]">
                      {item.reason}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </SectionWrapper>

      {/* --------- Section 3 (Tips) --------- */}
      <SectionWrapper className="!bg-white !border-0">
        <div className="mx-auto">
          <div className="flex items-center gap-3 mb-6 sm:mb-8">
            <div className="bg-primary/10 p-3 rounded-full">
              <FaInfoCircle className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-primary">
              Buyer Tips Based on Resale Value
            </h2>
          </div>

          <div className="sm:grid flex overflow-auto sm:grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-6 mb-8 md:mb-10">
            {tips.map((tip, index) => {
              const Icon = tip.icon; // pehle variable declare karo
              return (
                <div
                  key={index}
                  className="flex max-sm:w-[160px] flex-shrink-0 items-start flex-col gap-2 sm:gap-3 bg-gray-50 border border-primary/10 rounded-xl p-2 sm:p-5 hover:shadow-md transition border-l-4 border-l-primary"
                >
                  <div className="mt-1">
                    {/* yaha Icon ko component ki tarah render karo */}
                    <Icon className="text-primary text-lg sm:text-xl" />
                  </div>
                  <p className="text-gray-700 text-sm md:text-base">
                    {tip.text}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="bg-primary text-white rounded-xl p-3 sm:p-8 text-center shadow w-full sm:w-fit mx-auto">
            <div className="flex justify-center mb-3 sm:mb-4">
              <div className="bg-white/20 p-3 rounded-full">
                <FaCheckCircle className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
              </div>
            </div>
            <h3 className="text-base sm:text-lg md:text-xl font-semibold mb-2 sm:mb-3">
              Final Note
            </h3>
            <p className="text-sm md:text-base leading-relaxed max-w-4xl mx-auto">
              If you plan to sell your car in the future, choosing popular
              models from Maruti Suzuki, Toyota, Hyundai, and Mahindra is always
              a safe option. These cars have high demand in the resale market,
              ensuring minimal loss when selling.
            </p>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
};

export default ResellValue;
