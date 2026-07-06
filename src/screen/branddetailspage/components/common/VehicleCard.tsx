import Image from "next/image";
import React from "react";
import type { BrandVehicleItem } from "../../types/brandType";
import Link from "next/link";

interface VehicleCardProps {
  vehicleItem: BrandVehicleItem;
}

const VehicleCard: React.FC<VehicleCardProps> = ({ vehicleItem }) => {
  return (
    <div className="w-full max-w-[343px] rounded-lg md:rounded-xl drop-shadow-sm bg-white">
      {/* VehicleCard */}
      <div className="overflow-hidden rounded-tl-lg rounded-tr-lg relative group">
        <span className="text-[10px] sm:text-xs text-white bg-primary p-[4px_8px] rounded-sm absolute top-2 left-2 z-10">
          Emi start Rs <span className="underline">{vehicleItem.emi}</span>
        </span>

        <Image
          src={vehicleItem.image}
          alt={vehicleItem.name}
          width={318}
          height={226}
          className="object-cover w-full group-hover:scale-105 duration-300"
        />
      </div>

      <div className="p-[10px] sm:p-[10px_16px]">
        <h3 className=" text-[15px] sm:text-base font-medium leading-[140%]">
          {vehicleItem.name}
        </h3>

        <p className="text-primary text-[15px] sm:text-lg font-semibold">
          {vehicleItem.price}
        </p>
        <Link href={`/vehicles/${vehicleItem.id}`}>
          {/* button */}
          <button className="mx-auto bg-transparent border border-primary text-primary hover:text-white px-4 py-1.5 sm:py-2 rounded-md hover:bg-primary transition duration-300 cursor-pointer font-medium text-sm mt-4 w-full">
            View Details
          </button>
        </Link>
      </div>
    </div>
  );
};

export default VehicleCard;
