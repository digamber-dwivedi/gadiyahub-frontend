"use client";

import { ContactButton } from "@/components/comman";
import AppImage from "@/components/comman/AppImage";
import { APP_ROUTES } from "@/shared/constants";
import { CarCardProps } from "@/types";
import Link from "next/link";
import React from "react";
import { FaGasPump, FaRoad, FaUser, FaMapMarkerAlt } from "react-icons/fa";

const CarCard: React.FC<CarCardProps> = ({
  id = "",
  image,
  title = "Royal Enfield Bullet",
  price = 12,
  fuel = "Petrol",
  year = "2022",
  owner = "2nd Owner",
  kms = "12,000 Kms",
  address = "Hoodi, Bangalore",
}) => {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300 w-full">
      {/* Image */}
      <Link href={APP_ROUTES.USED_VEHICLE_DETAIL(id)}>
        <div className="relative overflow-hidden">
          <AppImage
            src={image}
            alt={title}
            width={400}
            height={260}
            className="h-56 w-full object-cover"
          />

          {/* subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-70"></div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Title */}
        <h3 className="text-lg font-semibold text-gray-900 leading-snug">
          {title} ({year})
        </h3>

        {/* Specs */}
        <div className="flex flex-wrap items-center text-[15px] text-gray-600 font-medium">
          <div className="flex items-center gap-1">
            <FaRoad className="text-primary" />
            {kms}
          </div>

          <span className="mx-2 text-gray-300">|</span>

          <div className="flex items-center gap-1">
            <FaGasPump className="text-primary" />
            {fuel}
          </div>

          <span className="mx-2 text-gray-300">|</span>

          <div className="flex items-center gap-1">
            <FaUser className="text-primary" />
            {owner}
          </div>
        </div>

        {/* Price + Location */}
        <div className="flex items-center justify-between">
          <div className="text-[21px] font-bold text-[#20569C]">
            ₹{price.toFixed(2)} Lakh
          </div>

          {address && (
            <div className="flex items-center text-gray-500 text-[15px] max-w-[50%]">
              <FaMapMarkerAlt className="mr-1" />
              <span className="truncate">{address}</span>
            </div>
          )}
        </div>

        {/* CTA Button */}
        <ContactButton
          id={id}
          userId={"userId"}
          image={image}
          title={title}
          rcNumber={"rcNumber"}
          className="mt-2 w-full"
        />
      </div>
    </div>
  );
};

export default CarCard;
