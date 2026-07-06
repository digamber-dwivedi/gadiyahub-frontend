"use client";

import { SectionWrapper } from "@/components/comman";
import React from "react";
import { FaCar, FaLightbulb } from "react-icons/fa";
import { roadData, tipsData } from "../constants/GroundClearanceGuide";
import Link from "next/link";
import { APP_ROUTES } from "@/shared/constants";
import { FiArrowUpRight } from "react-icons/fi";

const GroundClearanceGuide = () => {
  return (
    <>
      <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-primary to-gray-300 rounded-full" />
      <SectionWrapper className="rounded-2xl px-4 sm:px-6 py-6 sm:py-10">
        {/* Header */}
        <header
          className="text-center mb-4 sm:mb-6 md:mb-10 p-4 bg-gradient-to-r from-primary to-blue-900 text-white rounded-xl shadow-md"
          id="ground-clearance"
        >
          <h1 className="text-lg md:text-xl lg:text-2xl xl:text-4xl mb-2 flex items-center sm:justify-center gap-3">
            <FaCar /> Ground Clearance Guide
          </h1>
          <p className="text-sm md:text-lg opacity-90 max-w-2xl max-sm:text-start mx-auto">
            Choose the right car for your city based on road conditions and
            ground clearance requirements
          </p>
        </header>
        {/* Intro Section */}
        <div className=" sm:p-6 sm:rounded-xl mb-4 sm:mb-6 md:mb-10 sm:shadow-md flex gap-5 items-center">
          <div className="flex-1 ">
            <div className="inline-block mb-3">
              <h2 className="text-lg sm:text-xl md:text-2xl text-primary mb-1">
                What is Ground Clearance?
              </h2>
              <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-primary to-gray-300 rounded-full" />
            </div>

            <ul className="list-disc">
              <li className="mb-3 text-sm">
                <strong>Ground clearance</strong> is the distance between the
                lowest point of your vehicle and the road surface. It determines
                whether your car will easily pass over speed breakers and
                potholes or get stuck.
              </li>

              <li className="text-sm">
                Selecting a vehicle with appropriate ground clearance is crucial
                for ensuring a smooth and damage-free driving experience in your
                city.
              </li>
            </ul>
          </div>
          <div className="flex-1 text-center max-sm:hidden">
            <img
              src="/assets/ic_guide/ground-img.png"
              alt="Car ground clearance diagram"
              className="rounded-md w-full max-w-[400px] h-auto mx-auto"
            />
          </div>
        </div>
        {/* Road Types */}
        <div className="hidden md:grid md:grid-cols-3 gap-5 mb-6">
          {roadData.map((road) => {
            const RoadIcon = road.icon;
            return (
              <div
                key={road.type}
                className="bg-white rounded-xl shadow-md hover:-translate-y-1 transition-transform overflow-hidden"
              >
                <div
                  className={`sm:p-4 p-3 text-white flex items-center gap-3 bg-gradient-to-r ${road.gradient}`}
                >
                  <RoadIcon size={28} />
                  <h2 className="text-lg">{road.type}</h2>
                </div>
                <div className="sm:p-4 p-3 text-sm">
                  <p>{road.description}</p>
                  <div className="text-primary font-bold text-sm sm:text-base my-2">
                    Recommended GC: {road.gc}
                  </div>
                  <div>
                    {road.cars.map((car, i) => {
                      const CarIcon = car.icon;
                      return (
                        <div
                          key={car.name}
                          className="flex items-center py-2 border-b border-gray-300 last:border-b-0 text-sm"
                        >
                          <div className="w-8 h-8 flex items-center justify-center bg-blue-100 rounded-full text-primary mr-3">
                            <CarIcon />
                          </div>
                          <div className="font-medium">
                            <Link
                              key={i}
                              href={APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(
                                car.categoryName,
                                car.slug
                              )}
                              className="group flex items-center gap-1 text-primary text-sm px-2 py-1 rounded-full relative transition"
                            >
                              <span className="underline decoration-dashed group-hover:decoration-solid underline-offset-2 font-semibold transition-all duration-200">
                                {car.name}
                              </span>
                              <FiArrowUpRight className="text-[13px] opacity-70 group-hover:opacity-100 transition-opacity duration-200" />
                            </Link>
                          </div>
                          <div className="ml-auto font-bold text-primary">
                            {car.gc}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {/* Mobile Scroll */}
        <div className="flex md:hidden overflow-x-auto gap-4 pb-4">
          {roadData.map((road) => {
            const RoadIcon = road.icon;
            return (
              <div
                key={road.type}
                className="flex-shrink-0 w-65 bg-white rounded-xl shadow-md hover:-translate-y-1 transition-transform overflow-hidden"
              >
                <div
                  className={`p-4 text-white flex items-center gap-2 bg-gradient-to-r ${road.gradient}`}
                >
                  <RoadIcon size={28} />
                  <h2 className="text-sm sm:text-base">{road.type}</h2>
                </div>
                <div className="p-4 text-sm">
                  <p>{road.description}</p>
                  <div className="text-primary font-bold my-1">
                    Recommended GC: {road.gc}
                  </div>
                  <div>
                    {road.cars.map((car) => {
                      const CarIcon = car.icon;
                      return (
                        <div
                          key={car.name}
                          className="flex items-center py-1 border-b border-gray-300 last:border-b-0 text-sm"
                        >
                          <div className="w-7 h-7 flex items-center justify-center bg-blue-100 rounded-full text-primary mr-2">
                            <CarIcon />
                          </div>
                          <div className="font-medium">
                            {road.cars.map((model, i) => (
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
                          </div>
                          <div className="ml-auto font-bold text-primary">
                            {car.gc}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        {/* Tips Section */}
        <div className="bg-white p-4 sm:p-6 rounded-xl shadow-md mb-4 sm:mb-10 text-sm">
          <h2 className="text-lg flex items-center gap-2 text-primary">
            <FaLightbulb /> Quick Tips for Customers
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {tipsData.map((tip) => (
              <div
                key={tip.title}
                className="p-4 bg-gray-100 border-l-4 border-primary rounded text-sm"
              >
                <h3 className="font-semibold mb-1">{tip.title}</h3>
                <p>{tip.description}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </>
  );
};

export default GroundClearanceGuide;
