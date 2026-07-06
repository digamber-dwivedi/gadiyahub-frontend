import { CheckIcon } from "@/components/icons/Icon";
import { insuranceData } from "@/components/mapping/Helper";
import UsedHeading from "@/components/ui/heading/UsedHeading";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { IoArrowUpOutline } from "react-icons/io5";

// ✅ type defined here
type InsuranceItem = {
  id: number;
  tag: string;
  title: string;
  description: string;
  points: string[];
  image: any;
};

const PerfectChoice = () => {
  return (
    <section
      id="loaninsurance"
      className="w-full max-w-[1280px] mx-auto max-xl:px-4 pt-[60px] md:pt-20 flex flex-col gap-[30px] md:gap-10"
    >
      <div>
        <UsedHeading heading="Make the Perfect Choice" />
        <p className="text-sm md:text-base text-[#6C6354]">Get Started!</p>
      </div>
      {/* insurance section  */}
      <div className="flex flex-col gap-[50px] md:gap-[60px]">
        {insuranceData.map((item: InsuranceItem, index: number) => {
          const isReverse = index === 1;

          return (
            <div
              key={item.id}
              className={`flex justify-between items-center max-lg:flex-col gap-5 lg:gap-10   ${
                isReverse ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* image */}
              <Image
                src={item.image}
                alt={item.title}
                width={502}
                height={409}
              />

              {/* content */}
              <div className="w-full lg:max-w-[628px]">
                <span className="w-fit bg-[#E8EEF5] rounded p-[6px_12px] sm:p-[6px_16px] text-xs">
                  {item.tag}
                </span>

                <div className="flex flex-col gap-4 md:gap-5 pt-5 lg:pt-6">
                  <div className="flex flex-col gap-[6px] md:gap-2">
                    <h3 className="text-primary text-xl md:text-2xl xl:text-[28px] font-bold">
                      {item.title}
                    </h3>
                    <p className="text-sm md:text-base text-[#6C6354]">
                      {item.description}
                    </p>
                  </div>

                  <ul className="flex flex-col gap-[10px] md:gap-3">
                    {item.points.map((point: string, i: number) => (
                      <li
                        key={i}
                        className="inline-flex items-center gap-[6px] md:gap-2 xl:gap-3 max-sm:text-sm font-medium"
                      >
                        <span>
                          <CheckIcon />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
                {/* view all details button  */}
                <Link href="#">
                  <button className="text-white text-sm md:text-base bg-primary font-medium border border-primary rounded-[10px] group hover:text-primary hover:bg-transparent duration-300 inline-flex items-center gap-[10px] px-5 sm:p-[8px_24px] lg:p-[12px_32px] mt-8 md:mt-10  cursor-pointer h-[43px]">
                    View All Details
                    <span className="rotate-45">
                      <IoArrowUpOutline className="group-hover:text-primary text-white duration-300" />
                    </span>
                  </button>
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default PerfectChoice;
