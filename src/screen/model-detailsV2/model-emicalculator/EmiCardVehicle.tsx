import Image from "next/image";
import Link from "next/link";
import React from "react";
import type { EmiVehicle } from "./types/VarientsEmi";

interface EmiCardVehicleProps {
  vehicle: EmiVehicle;
}

const EmiCardVehicle = ({ vehicle }: EmiCardVehicleProps) => {
  return (
    <Link href={vehicle.slug}>
      <div className="bg-[#E8EEF5] rounded-lg sm:rounded-xl p-3 md:p-4 group cursor-pointer max-sm:max-w-[320px] w-full">
        <div className="overflow-hidden rounded-md sm:rounded-lg">
          <Image
            src={vehicle.image}
            alt={vehicle.name}
            width={337}
            height={224}
            className=" group-hover:scale-105 transition-transform duration-300 ease-in-out"
          />
        </div>

        <h3 className="sm:text-lg font-semibold leading-[140%] pt-3 sm:pt-4">
          {vehicle.name}
        </h3>

        <p className="text-sm text-[#5B5F63]">
          EMI starting at{" "}
          <span className="font-semibold underline">
            ₹{vehicle.emi.toLocaleString("en-IN")}/mo
          </span>
        </p>
      </div>
    </Link>
  );
};

export default EmiCardVehicle;
