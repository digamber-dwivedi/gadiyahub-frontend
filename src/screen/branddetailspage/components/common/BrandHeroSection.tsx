import Image from "next/image";
import Link from "next/link";
import React from "react";
import type { BrandHeroData } from "../../types/brandType";

interface BrandHeroSectionProps {
  data: BrandHeroData;
}

const BrandHeroSection = ({ data }: BrandHeroSectionProps) => {
  return (
    <section className="bg-primary h-[630px] flex pt-10 md:pt-[60px] justify-center text-center text-white px-3 py-10 border-t border-white/20">
      {/* brand hero section content */}

      <div className="space-y-4 md:space-y-5">
        {/* logo and desc */}

        <div className="space-y-4">
          <div className="flex flex-col items-center">
            <div className="bg-white p-2 sm:p-3 rounded-sm max-w-[80px] w-full">
              <Image src={data.logo} alt="brand_logo" width={80} height={50} />
            </div>

            <h1 className="text-2xl md:text-3xl xl:text-[32px] font-semibold leading-[140%] pt-1">
              {data.title}
            </h1>
          </div>

          {/* tag line and desc */}
          <div>
            <h3 className="text-[#B7EAFF]  font-medium leading-[140%]">
              {data.tagline}
            </h3>

            <p className="text-sm text-white/80 leading-[140%] font-normal max-w-[1024px] w-full mx-auto pt-1">
              {data.description}{" "}
              <span className="font-medium cursor-pointer">more</span>
            </p>
          </div>

          {/* numbers */}
          <div className="flex  items-center justify-between sm:justify-center gap-4 sm:gap-8 md:gap-12 pt-2 ">
            {data.stats.map((item, index) => (
              <div
                key={item.id}
                className={` sm:px-6 xl:px-10 ${
                  index === 1 ? "sm:border-x border-white/30" : ""
                }`}
              >
                <h2 className="text-lg sm:text-xl xl:text-2xl text-white font-medium">
                  {item.value}
                </h2>

                <p className="uppercase text-[11px] sm:text-sm leading-[140%]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          {/* btns */}
          <div className="flex max-sm:flex-col items-center justify-center gap-4 mt-8 md:mt-10">
            <Link href="#explorecollection" className="max-sm:w-full">
              <button className="bg-white text-primary hover:text-white text-sm md:text-base font-medium px-3 py-1.5 md:px-4 md:py-2 xl:px-8 rounded-full hover:bg-transparent transition-colors cursor-pointer border border-white hover:border-white/30 duration-300 max-sm:w-full">
                Explore Collection
              </button>
            </Link>

            <Link href="/compare" className="max-sm:w-full">
              <button className="hover:bg-white hover:text-primary text-white text-sm md:text-base font-medium px-3 py-1.5 md:px-4 md:py-2 xl:px-8 rounded-full bg-transparent transition-colors cursor-pointer border hover:border-white border-white/30 duration-300 max-sm:w-full">
                Compare All Models
              </button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandHeroSection;
