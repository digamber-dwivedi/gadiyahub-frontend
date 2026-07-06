import { CarCardProps } from "@/types";
import Image from "next/image";
import React from "react";
import {
  FaGasPump,
  FaRoad,
  FaUser,
  FaCalendarAlt,
  FaCogs,
  FaMapMarkerAlt,
  FaComments,
  FaChevronRight,
} from "react-icons/fa";

const SponsoredCarCard: React.FC<CarCardProps> = ({
  image,
  title,
  price,
  fuel,
  transmission,
  year,
  owner,
  kms,
}) => {
  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow hover:shadow-lg border border-gray-200 transition-all duration-300 max-w-sm w-full ">
      {/* Image Section */}
      <div className="relative w-full h-44">
        <Image
          src={image}
          alt={title || "Car Image"}
          layout="fill"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      {/* Content Section */}
      <div className="px-3 py-2 space-y-2">
        {/* Title */}
        <h4 className="text-base font-semibold text-gray-900 line-clamp-1">
          {title}
        </h4>

        {/* Fuel • Transmission • Owner */}
        <div className="flex justify- flex-wrap text-xs font-semibold text-gray-600 mt-1 gap-2">
          <div className="flex items-center gap-1 bg-gray-100 text-gray-700  px-2 py-1 rounded-sm shadow-xs border-1 border-primary/10 ">
            <FaCalendarAlt className="text-gray-500 text-[13px]" />
            <span>{year}</span>
          </div>
          <div className="flex items-center gap-1 bg-gray-100 text-gray-700  px-2 py-1 rounded-sm shadow-xs border-1 border-primary/10">
            <FaRoad className="text-gray-500 text-[13px]" />
            <span>{kms}</span>
          </div>
          <div className="flex items-center gap-1 bg-gray-100 text-gray-700   px-2 py-1 rounded-sm shadow-xs border-1 border-primary/10">
            <FaGasPump className="text-gray-500 text-[13px]" />
            <span>{fuel}</span>
          </div>
          <div className="flex items-center gap-1 1 bg-gray-100 text-gray-700  px-2 py-1 rounded-sm shadow-xs border-1 border-primary/10">
            <FaCogs className="text-gray-500 text-[13px]" />
            <span>{transmission}</span>
          </div>
          <div className="flex items-center gap-1 1 bg-gray-100 text-gray-70  px-2 py-1 rounded-sm shadow-xs border-1 border-primary/10 ">
            <FaUser className="text-gray-500 text-[13px]" />
            <span>{owner}</span>
          </div>
        </div>

        {/* Price & Location */}
        <div className="flex items-center justify-between">
          <div className="text-base font-extrabold text-primary">
            ₹{price && price.toFixed(2)} Lakh
          </div>
          <div className="flex items-center text-gray-500 text-xs">
            <FaMapMarkerAlt className="mr-1" />
            <span>Hoodi, Bangalore</span>
          </div>
        </div>

        {/* CTA */}
        <div className="border-t border-gray-200 pt-2">
          <button className="w-full btn btn-primary btn-sm flex justify-center items-center gap-1">
            <FaComments />
            Contact Seller
            <FaChevronRight size={12} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default SponsoredCarCard;
