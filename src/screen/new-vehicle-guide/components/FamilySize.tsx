"use client";
import { FaUserPlus, FaUsers, FaUsersCog } from "react-icons/fa";
import { SectionWrapper } from "@/components/comman";
import { BsFillPeopleFill } from "react-icons/bs";
import { FiArrowUpRight } from "react-icons/fi";
import Link from "next/link";
import { APP_ROUTES } from "@/shared/constants";
import { familyOptions } from "../constants/familyOptions";

const ICONS: Record<string, React.ReactNode> = {
  BsFillPeopleFill: <BsFillPeopleFill className="w-6 h-6 text-primary" />,
  FaUserPlus: <FaUserPlus className="w-6 h-6 text-green-600" />,
  FaUsersCog: <FaUsersCog className="w-6 h-6 text-yellow-600" />,
  FaUsers: <FaUsers className="w-6 h-6 text-red-600" />,
};

export default function FamilySize() {
  return (
    <>
      <div id="family-size" />
      <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-gray-800 to-gray-300 rounded-full" />
      <SectionWrapper className="rounded-xl !border-0">
        {/* Heading */}
        <div className="relative mb-2">
          <h2 className="text-lg md:text-2xl font-bold text-center mb-5 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            🚗 Family Size – Choose the Right Car
          </h2>
          <span className="absolute -bottom-2 sm:-bottom-3 left-1/2 transform -translate-x-1/2 w-16 sm:w-20 h-1 bg-primary rounded"></span>
        </div>
        {/* Cards */}
        <div className="flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-3 overflow-x-auto no-scrollbar">
          {familyOptions.map((item, index) => (
            <div
              key={index}
              className="max-sm:w-[250px] flex-shrink-0 rounded-xl p-3 bg-white border border-gray-200 flex flex-col justify-between h-auto hover:shadow-md hover:-translate-y-0.5 transition-all"
            >
              <div className="flex items-center gap-2 mb-2">
                {ICONS[item.icon]}
                <h3 className="text-sm md:text-base font-semibold text-black group-hover:text-primary">
                  {item.title}
                </h3>
              </div>
              <p className="text-sm text-black mb-2">{item.description}</p>
              {/* Cars */}
              <div className="">
                <p className="text-xs mb-2 mt-2">
                  Check Full Details to click on this vehicle name
                </p>
                <div className="flex flex-wrap justify-between gap-2 mt-auto">
                  {item.cars.map((car, idx) => (
                    <Link
                      key={idx}
                      href={APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(
                        car.categoryName,
                        car.slug
                      )}
                      className="group flex items-center gap-2 text-primary text-base px-2 py-1 rounded-full relative transition"
                    >
                      <span className="underline decoration-dashed group-hover:decoration-solid underline-offset-2 font-semibold transition-all duration-200">
                        {car.name}
                      </span>
                      <FiArrowUpRight className="text-[14px] opacity-70 group-hover:opacity-100" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Rules Box */}
        <div className="mt-6 p-3 bg-blue-50 rounded-lg border border-blue-200 text-sm text-gray-700">
          <p className="mb-1 font-semibold">💡 Rule:</p>
          <ul className="list-disc pl-4 space-y-1">
            <li>
              Always choose a car with at least 1 extra seat (e.g., for 5
              members → a 6-seater is best).
            </li>
            <li>
              Compare variants, prices, and features according to your family's
              needs and budget.
            </li>
            <li>
              Check discounts and deals on{" "}
              <a
                href="https://www.gadiyaHub.com"
                className="text-primary font-medium hover:underline"
              >
                GadiyaHub.com
              </a>
              .
            </li>
          </ul>
        </div>
      </SectionWrapper>
    </>
  );
}
