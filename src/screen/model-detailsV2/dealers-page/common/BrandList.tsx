import React from "react";
import type { Brandlists } from "../types/Dealerstype";
import Image from "next/image";

interface Props {
  item: Brandlists;
  isActive: boolean;
  onSelect: (item: Brandlists) => void;
}

const BrandList: React.FC<Props> = ({ item, isActive, onSelect }) => {
  return (
    <div
      onClick={() => onSelect(item)}
      className={`group border sm:rounded-2xl rounded-lg sm:px-4 sm:py-3 px-2 py-1.5 cursor-pointer text-center bg-white
      ${
        isActive
          ? "border-primary shadow-md"
          : "border-gray-200 hover:border-primary"
      }`}
    >
      <div className="h-[70px] flex items-center justify-center mb-3">
        {item.logo && (
          <Image
            src={`https://gadiyadekho-media.s3.ap-south-1.amazonaws.com/Web-Media/Images/new-vehicle/${item.logo}`}
            alt={item.name}
            width={80}
            height={80}
            className="object-contain"
          />
        )}
      </div>

      <p
        className={`sm:text-[15px] text-[14px] w-full truncate font-semibold ${
          isActive ? "text-primary" : "text-black"
        }`}
      >
        {item.name}
      </p>
    </div>
  );
};

export default BrandList;
