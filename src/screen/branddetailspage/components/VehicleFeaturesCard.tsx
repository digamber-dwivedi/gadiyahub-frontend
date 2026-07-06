import Image from "next/image";
import React from "react";
import type { VehicleFeature } from "../types/brandType";

interface VehicleFeaturesCardProps {
  vehicle?: VehicleFeature;
}

const VehicleFeaturesCard = ({ vehicle }: VehicleFeaturesCardProps) => {
  if (!vehicle) return null;

  return (
    <div className="relative w-full max-sm:max-w-[320px]  max-w-[400px] rounded-xl overflow-hidden">
      <span className="text-[10px] sm:text-xs bg-[#EFEDED] p-[4px_16px] sm:p-[4px_20px] rounded-full absolute top-2 left-3 ">
        {vehicle.transmission}
      </span>

      <Image
        src={vehicle.image}
        alt={vehicle.name}
        width={400}
        height={300}
        className="object-cover w-full rounded-xl"
      />

      <div className="absolute bottom-0 left-0 p-3 sm:p-4 text-white bg-gradient-to-t from-black/90 via-black/50 to-transparent w-full">
        <h3 className="text-sm sm:text-base font-medium">{vehicle.name}</h3>

        <ul className="text-xs sm:text-sm flex flex-wrap gap-x-6 gap-y-1 pl-3">
          {vehicle.safety?.slice(0, 2).map((item, index) => (
            <li key={index} className="list-disc">
              {item}
            </li>
          ))}
        </ul>

        <div className="pt-2">
          <p className="text-[10px] sm:text-xs">Price Range</p>

          <h4 className="text-sm sm:text-base font-semibold">
            {vehicle.minPrice} - {vehicle.maxPrice}
          </h4>
        </div>
      </div>
    </div>
  );
};

export default VehicleFeaturesCard;
