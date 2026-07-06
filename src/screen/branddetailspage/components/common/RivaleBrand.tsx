"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { rivalryBrands } from "../../data/brandData";

const RivaleBrand: React.FC = () => {
  return (
    <section className="bg-white w-full lg:p-[16px_20px] xl:p-[18px_28px]  max-lg:border-none border border-[#E1E8ED] rounded-lg sm:rounded-xl  2xl:min-w-[440px]">
      {/* Heading */}
      <h3 className="text-xl font-semibold leading-[150%] pb-5">
        Explore Other Rivalry Brands
      </h3>
      {/* Brand List */}
      <div className="max-lg:pb-2">
        <div className="flex gap-3 flex-col overflow-y-auto no-scrollbar">
          {rivalryBrands.map((brand) => (
            <Link key={brand.id} href={brand.link}>
              <div className="w-full  bg-[#EEF2F8] flex items-center gap-5 md:gap-6 lg:gap-4 p-2 sm:p-3 cursor-pointer rounded-lg hover:bg-[#e4ebf3] transition">
                {/* Brand Image */}
                <Image
                  src={brand.image}
                  alt={brand.name}
                  width={32}
                  height={35}
                  className="object-contain"
                />
                {/* Brand Name */}
                <div>
                  <h5 className="font-semibold text-base leading-[150%] text-primary">
                    {brand.name}
                  </h5>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
export default RivaleBrand;
