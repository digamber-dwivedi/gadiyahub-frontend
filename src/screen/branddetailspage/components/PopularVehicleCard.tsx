import Image from "next/image";
import React from "react";
import type { Vehicle } from "../types/brandType";
import Link from "next/link";

type VehicleCardProps = {
  vehicle: Vehicle;
};

const VehicleCard = ({ vehicle }: VehicleCardProps) => {
  return (
    <Link href="">
      <div className="w-full max-w-[250px] rounded-lg drop-shadow-sm cursor-pointer bg-white group">
        <div className="overflow-hidden rounded-tl-lg rounded-tr-lg">
          <Image
            src={vehicle.image}
            alt={vehicle.name}
            width={300}
            height={150}
            className="object-cover group-hover:scale-105 duration-300"
          />
        </div>
        <div className="p-[10px] sm:p-3">
          <h3 className="text-base sm:text-lg font-semibold leading-[140%]">
            {vehicle.name}
          </h3>
          <p className="text-primary text-sm sm:text-base font-medium">
            {vehicle.price}
          </p>
        </div>
      </div>
    </Link>
  );
};

export default VehicleCard;
