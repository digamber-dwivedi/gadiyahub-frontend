"use client";

import { CardLazyImage } from "@/components/comman";
import { useWebModelSafetyRating } from "@/redux/services/new_vehicle";
import { APP_ROUTES } from "@/shared/constants";
import Link from "next/link";
import React from "react";
import { FaStar } from "react-icons/fa";

const VehicleList = () => {
  const { data, isLoading } = useWebModelSafetyRating({
    PageNo: 1,
    PageSize: 24,
    safetyRating: 5,
  });

  const skeletonArray = Array(8).fill(null);

  return (
    <section className="bg-gray-50 min-h-screen py-8 sm:py-10 md:py-12 px-4 sm:px-6 md:px-12">
      {/* Heading */}
      <div className="text-center mb-8 sm:mb-10">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary mb-2">
          ⭐ 5-Star Rated Vehicles
        </h2>
        <p className="text-gray-600 text-sm sm:text-base">
          India's top safety-rated cars — stylish, safe, and performance-driven.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6 md:gap-8">
        {isLoading
          ? skeletonArray.map((_, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-md p-4 sm:p-5 animate-pulse"
              >
                <div className="w-full aspect-[4/3] mb-4 rounded-xl bg-gray-200" />
                <div className="h-5 w-3/4 mx-auto bg-gray-200 rounded mb-3" />
                <div className="flex justify-center gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <div
                      key={j}
                      className="w-4 h-4 sm:w-5 sm:h-5 bg-gray-200 rounded"
                    />
                  ))}
                </div>
                <div className="h-9 w-32 mx-auto bg-gray-200 rounded-lg" />
              </div>
            ))
          : data?.data?.map((vehicle) => (
              <div
                key={vehicle.id}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-4 sm:p-5 flex flex-col items-center text-center group"
              >
                {/* Vehicle Image */}
                <div className="relative w-full aspect-[4/3] mb-4 overflow-hidden rounded-xl">
                  <CardLazyImage
                    src={vehicle.imagePath || ""}
                    alt={vehicle.name}
                  />
                </div>

                {/* Vehicle Name */}
                <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-800 mb-2 group-hover:text-primary transition-colors">
                  {vehicle.name}
                </h3>

                {/* 5-Star Rating */}
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className="text-yellow-400 text-sm sm:text-base md:text-lg mr-1"
                    />
                  ))}
                </div>

                {/* CTA Button */}
                <Link
                  href={`${APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(
                    vehicle.categoryName || "",
                    vehicle.slug || ""
                  )}`}
                  className="bg-primary text-white text-sm sm:text-base px-4 sm:px-6 py-2 rounded-lg font-medium hover:bg-primary/90 transition"
                >
                  View Details
                </Link>
              </div>
            ))}
      </div>
    </section>
  );
};

export default VehicleList;
