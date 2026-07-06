"use client";

import { CardLazyImage } from "@/components/comman";
import { APP_ROUTES } from "@/shared/constants";
import Link from "next/link";
import React from "react";
import { FaArrowRight } from "react-icons/fa";

interface Vehicle {
  name: string;
  slug: string;
  categoryName: string;
  imagePath: string;
  powerValues: number;
}

const TactorCard = ({ vehicle }: { vehicle: Vehicle }) => {
  return (
    <Link
      href={`${APP_ROUTES.NEW_VEHICLE_MODEL_DETAILS(
        vehicle.categoryName || "",
        vehicle.slug
      )}`}
    >
      <div className="relative bg-white rounded-xl border border-gray-200 transform transition duration-300 overflow-hidden group cursor-pointer">
        <div className="md:h-55 h-48 w-full overflow-hidden">
          <CardLazyImage
            src={vehicle.imagePath}
            alt={vehicle.name}
            responsiveSizes={
              "(max-width: 640px) 150px, (max-width: 1024px) 250px, 270px"
            }
          />
        </div>
        <div
          className="absolute top-full flex flex-col w-full h-full justify-center items-center text-center space-y-1
          bg-white/60 backdrop-blur-xs text-black group-hover:top-0
          transition-all duration-500 ease-in-out z-10"
        >
          <h3 className="text-xl font-bold text-gray-800 leading-tight">
            {vehicle.name}
          </h3>

          <div className="text-lg font-semibold text-primary">
            <p className="text-xs uppercase tracking-wide text-gray-600">
              {vehicle.powerValues} HP
            </p>
          </div>

          <button className="btn btn-sm btn-outline btn-primary mt-1">
            View Details <FaArrowRight className="text-sm" />
          </button>
        </div>
      </div>
    </Link>
  );
};

export default TactorCard;
