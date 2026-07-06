import React from "react";
import Image from "next/image";
import {
  FaCalendarAlt,
  FaRoad,
  FaGasPump,
  FaCogs,
  FaUser,
  FaMapMarkerAlt,
  FaComments,
  FaChevronRight,
} from "react-icons/fa";
import { RippleButton } from "@/components/ui/button";
import { filterVehicleItem } from "@/redux/services/used_vehicle/types";
import { formatPrice } from "@/shared/utils/FormatPrice";

type Props = {
  vehicle: filterVehicleItem;
};

const CompactCardInfo = ({
  icon,
  label,
}: {
  icon: React.ReactNode;
  label?: string | number | null;
}) => (
  <div className="flex items-center gap-1.5 text-gray-600">
    <span className="text-primary text-xs">{icon}</span>
    <span className="text-xs font-medium truncate">{label ?? "N/A"}</span>
  </div>
);

const SponsoredCarCard: React.FC<Props> = ({ vehicle }) => {
  const image = vehicle?.imageUrl ?? "/no-image1.jpg";
  const title = String(vehicle?.makerModel ?? vehicle?.makerModel ?? "Vehicle");
  const price = Number(vehicle?.amount ?? 0);
  const year = String(
    vehicle?.manufacturingDateFormatted ??
    vehicle?.manufacturingDateFormatted ??
    "N/A"
  );
  const kms = `${vehicle?.odometerReading ?? 0} Kms`;
  const fuel = vehicle?.fuelType ?? "N/A";
  const transmission = vehicle?.bodyType ?? "N/A";
  const owner = vehicle?.ownerName ?? "N/A";
  const location = `${vehicle?.cityName ?? ""}${vehicle?.stateName ? ", " + vehicle?.stateName : ""
    }`;

  return (
    <div className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl border border-gray-100 transition-all duration-300 hover:-translate-y-1 w-full max-w-xs mx-auto relative">

      {/* Image Section */}
      <div className="relative w-full h-48 cursor-pointer overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content Section */}
      <div className="p-3 space-y-3">
        {/* Title and Price */}
        <div className="flex items-start justify-between gap-2">
          <h4 className="text-sm font-bold text-gray-900 line-clamp-2 flex-1 leading-tight">
            {title}
          </h4>
          <div className="text-base font-bold text-primary bg-gradient-to-r from-primary/10 to-primary/5 px-2 py-1 rounded-lg whitespace-nowrap">
            ₹{formatPrice(price)}
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center text-gray-600">
          <FaMapMarkerAlt className="text-primary text-xs mr-1.5 flex-shrink-0" />
          <span className="text-xs font-medium truncate">{location || "Location N/A"}</span>
        </div>

        {/* Features Grid - Compact */}
        <div className="grid grid-cols-2 gap-1.5">
          <CompactCardInfo icon={<FaCalendarAlt />} label={year} />
          <CompactCardInfo icon={<FaRoad />} label={kms} />
          <CompactCardInfo icon={<FaGasPump />} label={fuel} />
          <CompactCardInfo icon={<FaCogs />} label={transmission} />
        </div>

        {/* Owner Info - Compact */}
        <div className="flex items-center justify-between bg-gradient-to-r from-blue-50 to-indigo-50 px-2 py-1.5 rounded-lg border border-blue-100">
          <div className="flex items-center gap-1.5">
            <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
              <FaUser className="text-white text-xs" />
            </div>
            <span className="text-xs font-semibold text-gray-700 truncate">{owner}</span>
          </div>
          <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse flex-shrink-0"></div>
        </div>

        {/* CTA Button */}
        <div className="pt-1">
          <RippleButton className="w-full gap-2 py-2 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white font-semibold rounded-lg transition-all duration-300 hover:shadow-md text-sm">
            <div className="flex items-center justify-center gap-1.5">
              <FaComments className="text-white text-xs" />
              <span>Contact Seller</span>
              <FaChevronRight size={10} className="group-hover:translate-x-0.5 transition-transform" />
            </div>
          </RippleButton>
        </div>
      </div>

      {/* Hover Effect Border */}
      <div className="absolute inset-0 rounded-xl border border-transparent group-hover:border-primary/20 transition-all duration-300 pointer-events-none" />
    </div>
  );
};

export default SponsoredCarCard;