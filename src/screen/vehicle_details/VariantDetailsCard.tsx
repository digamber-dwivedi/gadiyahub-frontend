"use client";
import Link from "next/link";
import React, { useState } from "react";
import { FaRegEdit, FaRegHeart } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { RiShareFill } from "react-icons/ri";
import { vehicleList } from "./data/VarientsList";

/*  TYPES in main file */
type Vehicle = {
  id: number;
  year: number;
  name: string;
  variantOptions: string[];
  selectedVariant: string;
  description: string;
  price: string;
  emi: string;
  location: string;
};

const VariantDetailsCard = () => {
  const [cityMap, setCityMap] = useState<Record<number, string>>({});
  const [variantMap, setVariantMap] = useState<Record<number, string>>({});

  /* city edit */
  const handleEditCity = (id: number, currentCity: string) => {
    const newCity = prompt("Enter new city", currentCity);
    if (newCity && newCity.trim() !== "") {
      setCityMap((prev) => ({
        ...prev,
        [id]: newCity,
      }));
    }
  };

  /* variant change */
  const handleVariantChange = (id: number, value: string) => {
    setVariantMap((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  return (
    <>
      {(vehicleList as Vehicle[]).map((vehicle) => (
        <section
          key={vehicle.id}
          className="w-full  h-fit flex flex-col gap-5 md:gap-6 border border-[#E8EEF5] rounded-xl p-[20px_14px] sm:p-[20px_16px] md:p-[24px_28px]"
        >
          {/* top */}
          <div className="flex justify-between items-center">
            <span className="w-fit bg-[#E8EEF5] rounded p-[6px_12px] sm:p-[6px_16px] text-xs">
              Mfg Yr: {vehicle.year}
            </span>

            <div className="flex items-center gap-[6px]">
              <FaRegHeart className="cursor-pointer" />
              <RiShareFill className="text-base cursor-pointer" />
            </div>
          </div>

          <div className="flex flex-col gap-3 md:gap-4">
            {/*  NAME + VARIANT SELECT */}
            <div className="flex flex-col gap-1 sm:gap-[6px] md:gap-2">
              <h3 className="text-xl md:text-2xl font-semibold leading-[24px]">
                {vehicle.name}{" "}
                {variantMap[vehicle.id] || vehicle.selectedVariant}
              </h3>
              <p className="text-[#6C6354] text-sm leading-normal ">
                {vehicle.description}{" "}
                <span className="underline font-medium cursor-pointer">
                  more
                </span>
              </p>
            </div>
            {/* change city input */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FaLocationDot className="text-primary" />

                <p className="text-sm text-[#6C6354]">
                  {cityMap[vehicle.id] || vehicle.location}
                </p>
              </div>
              {/* edit city btn  */}
              <button
                onClick={() => handleEditCity(vehicle.id, vehicle.location)}
                className="text-xs text-[#6C6354] inline-flex items-center gap-2 cursor-pointer"
              >
                Change City{" "}
                <span>
                  <FaRegEdit className="text-lg text-primary" />
                </span>
              </button>
            </div>

            <div className="bg-primary w-full h-[1px]"></div>

            {/* price */}
            <div className="flex justify-between items-center gap-1">
              <div>
                <span className="text-[#6C6354] text-sm">Price</span>
                <h4 className="text-lg md:text-xl text-primary font-bold leading-[18px] ">
                  {vehicle.price}
                </h4>
              </div>
              <Link href="#" className="underline text-xs cursor-pointer">
                EMI starts @ {vehicle.emi} /mo
              </Link>
            </div>

            {/* location + buttons */}
            <div className="flex flex-col gap-5 md:gap-6 ">
              <div className="flex flex-col gap-2">
                <p className="text-xs sm:text-sm font-semibold uppercase leading-[150%] text-black/80">
                  Select Variant
                </p>
                {/*  SELECT DROPDOWN */}
                <select
                  value={variantMap[vehicle.id] || vehicle.selectedVariant}
                  onChange={(e) =>
                    handleVariantChange(vehicle.id, e.target.value)
                  }
                  className="w-full bg-[#E8EEF5] rounded px-2 py-3 sm:py-4 text-sm outline-none"
                >
                  {vehicle.variantOptions.map((variant, index) => (
                    <option key={index} value={variant}>
                      {variant}
                    </option>
                  ))}
                </select>
              </div>

              {/* btns */}
              <div className="w-full flex max-sm:flex-col  gap-3">
                <button className="w-full bg-primary text-white text-sm md:text-base font-medium py-2 px-3 xl:p-[8px_32px] border border-primary rounded-lg hover:bg-transparent hover:text-primary duration-300 cursor-pointer">
                  Get Best Offer
                </button>

                <Link href="" className="w-full">
                  <button className="w-full hover:bg-primary hover:text-white text-sm md:text-base  font-medium py-2 px-3 xl:p-[8px_32px] border border-primary rounded-lg bg-transparent text-primary duration-300 cursor-pointer">
                    Get On Road Price
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}
    </>
  );
};

export default VariantDetailsCard;
