"use client";

import React, { useState } from "react";

import Image from "next/image";
import { selectcategories } from "@/screen/model-detailsV2/dealers-page/data/Dealersdata";
import type { Categorydata } from "@/screen/model-detailsV2/dealers-page/types/Dealerstype";

const BrandOtherCatgory = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  return (
    <section className="bg-white p-[16px_12px] md:p-4 xl:p-5 rounded-lg md:rounded-xl drop-shadow-lg">
      {/* title  */}
      <h3 className="text-xl  lg:text-xl font-semibold leading-[150%] ">
        [Brand Name] Also Works In
      </h3>
      {/* category list   */}
      <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-3    gap-2.5  mt-6">
        {selectcategories.map((cat: Categorydata) => {
          const selected = selectedId === cat.id;

          return (
            <div
              key={cat.id}
              onClick={() => setSelectedId(cat.id)}
              className={`
                cursor-pointer  rounded-lg sm:p-4 p-2 max-sm:py-3 bg-white transition-all duration-300
                flex flex-col items-center justify-center h-fit

                ${
                  selected
                    ? "border-primary border shadow-sm scale-[1.05]"
                    : "border-[#E1E8ED] hover:border-primary/40 border hover:shadow-md"
                }
              `}
            >
              {/* IMAGE */}
              <div className=" flex items-center justify-center">
                <Image
                  src={`https://gadiyadekho-media.s3.ap-south-1.amazonaws.com/Web-Media/Images/${cat.imagePath}`}
                  alt={cat.name}
                  className="object-contain  transition-transform duration-300"
                  width={60}
                  height={60}
                />
              </div>

              {/* TEXT */}
              <h5
                className={`mt-2 text-[14px]  font-semibold text-center truncate w-full
                  ${
                    selected
                      ? "bg-gradient-to-r from-[#6366F1] to-[#EC4899] bg-clip-text text-transparent"
                      : "text-primary"
                  }
                `}
              >
                {cat.name}
              </h5>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default BrandOtherCatgory;
