import { similarVehiclesData } from "@/components/mapping/Helper";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaRegHeart } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { IoArrowUpOutline } from "react-icons/io5";

type Vehicle = {
  id: number;
  name: string;
  year: number;
  image: any;
  numberPlate: string;
  owner: string;
  fuel: string;
  kms: string;
  price: number;
  location: string;
};

const SimilarVehicles = () => {
  return (
    <section className="flex gap-6 flex-wrap">
      {similarVehiclesData.map((vehicle: Vehicle) => (
        <div
          key={vehicle.id}
          className="w-full max-w-[367px] rounded-xl border border-[#E8EEF5] shadow"
        >
          <Image
            src={vehicle.image}
            alt="car_img"
            width={367}
            height={235}
            className="object-contain rounded-tr-xl rounded-tl-xl"
          />

          {/* content  */}
          <div className="p-[16px_12px] md:p-[20px_16px] flex flex-col gap-4 md:gap-5 xl:gap-6">
            <div className="flex justify-between items-center">
              <h4 className="text-sm md:text-base xl:text-lg font-semibold">
                {vehicle.name} ({vehicle.year})
              </h4>
              <span className="cursor-pointer">
                <FaRegHeart />
              </span>
            </div>

            {/* vehicles details */}
            <div className="flex items-center flex-wrap gap-[10px]  ">
              <span className="w-fit bg-[#F5F5F5] text-xs p-[3px_6px] rounded-[2px] ">
                {vehicle.numberPlate}
              </span>
              <span className="w-fit bg-[#F5F5F5] text-xs p-[3px_6px] rounded-[2px] ">
                {vehicle.owner}
              </span>
              <span className="w-fit bg-[#F5F5F5] text-xs p-[3px_6px] rounded-[2px] ">
                {vehicle.fuel}
              </span>
              <span className="w-fit bg-[#F5F5F5] text-xs p-[3px_6px] rounded-[2px] ">
                {vehicle.kms}
              </span>
            </div>

            {/* price and location  section  */}
            <div className="w-full flex justify-between items-center">
              <h3 className="text-base md:text-lg xl:text-xl font-bold text-primary">
                ₹{vehicle.price.toLocaleString()}
              </h3>

              <Link href="#">
                <button className="w-fit bg-primary text-white text-xs md:text-sm font-medium p-[6px_16px] border border-primary rounded hover:bg-transparent hover:text-primary duration-300 cursor-pointer">
                  View Details
                </button>
              </Link>
            </div>

            {/* line */}
            <div className="border border-dashed border-[#E8EEF5]"></div>

            {/* location and contact btn */}
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span>
                  <FaLocationDot className="text-primary" />
                </span>
                <p className="text-xs md:text-sm">{vehicle.location}</p>
              </div>

              <Link href="#">
                <button className="text-black text-sm md:text-base  font-medium group hover:text-primary duration-300 inline-flex items-center gap-[10px] cursor-pointer underline">
                  Contect Seller
                  <span className="rotate-45">
                    <IoArrowUpOutline className="group-hover:text-primary text-black duration-300" />
                  </span>
                </button>
              </Link>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default SimilarVehicles;
