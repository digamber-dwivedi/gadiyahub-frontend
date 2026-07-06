import Image from "next/image";
import React from "react";
import type { ModelReviewItem } from "../types/brandType";

interface ModelReviwCardProps {
  item: ModelReviewItem;
}

const ModelReviwCard = ({ item }: ModelReviwCardProps) => {
  return (
    <div className="w-full max-w-[250px] rounded-lg drop-shadow-sm cursor-pointer bg-white group ">
      <div className="overflow-hidden rounded-tl-lg rounded-tr-lg">
        <Image
          src={item.image}
          alt="model_img"
          width={300}
          height={150}
          className="object-cover group-hover:scale-105 duration-300"
        />
      </div>

      <div className="p-[10px] sm:p-3">
        <h3 className="text-base  font-medium leading-[140%]">{item.title}</h3>

        <p className="text-sm text-[#6C6354] leading-[140%] pt-1 line-clamp-3">
          {item.description}
        </p>
        <button className="text-sm text-[#6C6354]  font-medium underline">
          Read More
        </button>
      </div>
    </div>
  );
};

export default ModelReviwCard;
