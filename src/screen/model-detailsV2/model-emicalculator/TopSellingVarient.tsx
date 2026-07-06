import UsedHeading from "@/components/ui/heading/UsedHeading";
import Image from "next/image";
import React from "react";
import { GetEmiArrowIcons, GetEmiIcons } from "../common/CommonIcons";
import { topSellingVariants } from "./data/VarientsEmiData";

const TopSellingVarient = () => {
  return (
    <section className="flex flex-col gap-6 sm:gap-8">
      <UsedHeading heading="Top selling varients" />

      {/* responsive container */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 xl:gap-10">
        {topSellingVariants.map((item) => (
          <div key={item.id} className="bg-white rounded-xl drop-shadow-lg">
            {/* image */}
            <div className="relative">
              <Image
                src={item.image}
                alt="Model Image"
                width={680}
                height={430}
                className="w-full h-auto object-cover"
              />

              <div className="absolute bottom-0 left-0 p-3 sm:p-4 bg-gradient-to-t from-black/90 via-black/50 to-transparent w-full">
                <span className="bg-[#FCF8F9]/70 px-3 py-[2px] text-[10px] sm:text-xs font-semibold  uppercase tracking-[1px] text-[#575F6B] mb-1 inline-block rounded-full">
                  {item.tag}
                </span>

                <h3 className="text-white text-lg sm:text-xl lg:text-2xl font-semibold leading-[150%]">
                  {item.title}
                </h3>

                <p className="text-white text-sm sm:text-base md:text-lg">
                  {item.fuelType}
                </p>
              </div>
            </div>

            {/* content */}
            <div className="p-3 sm:p-4 flex flex-col gap-4">
              {/* price + emi */}
              <div
                className="flex flex-col sm:flex-row md:flex-col lg:flex-row lg:items-center sm:items-center md:items-start sm:justify-between md:justify-start lg:justify-between 
                sm:gap-4 gap-3"
              >
                <div>
                  <p className="text-[#5E5F61] text-xs uppercase tracking-[1px] font-medium">
                    On-Road Price
                  </p>
                  <h4 className="text-xl sm:text-2xl font-semibold leading-[150%]">
                    {item.price}
                  </h4>
                </div>

                <div className="bg-[#E8EEF5] p-3 md:p-4 rounded-[6px] flex items-center gap-3 sm:gap-5 max-sm:w-fit">
                  <span>
                    <GetEmiIcons />
                  </span>

                  <div>
                    <h5 className="text-sm sm:text-base md:text-lg font-semibold leading-[150%]">
                      Get EMI : {item.emi.amount}
                    </h5>
                    <p className="text-xs sm:text-sm text-[#5E5F61]">
                      {item.emi.interest}
                    </p>
                  </div>

                  <span>
                    <GetEmiArrowIcons />
                  </span>
                </div>
              </div>

              {/* specifications */}
              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-2 lg:grid-cols-4 gap-3 xl:gap-4">
                {item.specifications.map((spec, index) => (
                  <div
                    key={index}
                    className="bg-[#F6F3F4] p-3 xl:p-[12px_20px] rounded-sm sm:rounded-lg text-center"
                  >
                    <span className="flex justify-center">{spec.icon}</span>

                    <p className="text-[10px] sm:text-xs text-[#5E5F61] uppercase font-semibold pt-2">
                      {spec.label}
                    </p>

                    <h5 className="text-sm sm:text-base md:text-lg font-semibold leading-[150%]">
                      {spec.value}
                    </h5>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopSellingVarient;
