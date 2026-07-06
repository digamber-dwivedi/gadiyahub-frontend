"use client";

import React, { useState } from "react";
import { selectcategories } from "./data/Dealersdata";
import type { Category, Categorydata } from "./types/Dealerstype";
import Image from "next/image";
import DealerSectionHeader from "./common/DealerSectionHeader";

const Bycatgory = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  return (
    <section className="bg-white p-[16px_12px] md:p-4 xl:p-5 rounded-lg md:rounded-xl drop-shadow-lg">
      {/* title  */}

      <DealerSectionHeader
        title="Browse by Category"
        description="Explore trusted dealers for the right vehicle with better options and availability."
      />

      {/* category list   */}
      <div className="grid sm:grid-cols-3 xl:grid-cols-4 grid-cols-2 gap-2.5 sm:gap-5 mt-6">
        {selectcategories.map((cat: Categorydata) => {
          const selected = selectedId === cat.id;

          return (
            <div
              key={cat.id}
              onClick={() => setSelectedId(cat.id)}
              className={`
                cursor-pointer sm:rounded-2xl rounded-xl sm:p-4 p-2 max-sm:py-3 bg-white transition-all duration-300
                flex flex-col items-center justify-center sm:h-[190px] h-[160px]

                ${
                  selected
                    ? "border-primary border-2 shadow-lg scale-[1.05]"
                    : "border-[#E1E8ED] hover:border-primary/40 border hover:shadow-md"
                }
              `}
            >
              {/* IMAGE */}
              <div className="sm:h-[150px] h-[120px] flex items-center justify-center">
                <Image
                  src={`https://gadiyadekho-media.s3.ap-south-1.amazonaws.com/Web-Media/Images/${cat.imagePath}`}
                  alt={cat.name}
                  className="object-contain h-full transition-transform duration-300"
                  width={120}
                  height={120}
                />
              </div>

              {/* TEXT */}
              <h5
                className={`mt-2 text-[14px] sm:text-[16px] font-semibold text-center truncate w-full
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

export default Bycatgory;
