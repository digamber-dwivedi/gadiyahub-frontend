// components/BestSellerCard.tsx

import Image from "next/image";
import React from "react";
import type { BestSellerCar } from "../types/brandType";

interface Props {
  item: BestSellerCar;
}

const BestSellerCard = ({ item }: Props) => {
  return (
    <div className="w-[380px] sm:w-[503px] rounded-lg p-3 md:p-4 drop-shadow-sm bg-white flex items-center gap-3 sm:gap-4 relative overflow-hidden">
      {/* BestSellerCard */}
      {item.tag && (
        <span className="bg-[#93000A] text-white text-[10px] uppercase px-3 py-1 absolute top-0 right-0 rounded-bl-lg leading-normal">
          {item.tag}
        </span>
      )}
      {/* image  */}
      <div>
        <Image
          src={item.image}
          alt={item.title}
          width={120}
          height={120}
          className="rounded-md"
        />
      </div>

      {/* content  */}
      <div>
        <h3 className="text-sm sm:text-base">{item.title}</h3>

        <ul className="text-xs sm:text-sm text-[#555F6C] flex gap-6  pl-3 flex-wrap">
          {item.features.map((feature) => (
            <li className="list-disc" key={feature.id}>
              {feature.label}
            </li>
          ))}
        </ul>

        <p className="text-sm sm:text-base font-semibold text-primary">
          {item.price}
        </p>
      </div>
    </div>
  );
};

export default BestSellerCard;
