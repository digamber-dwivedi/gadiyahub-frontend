"use client";

import Link from "next/link";
import React, { useState } from "react";
import { FaRegHeart } from "react-icons/fa";
import { RiShareFill } from "react-icons/ri";
import { CardLazyImage } from "@/components/comman";

type Props = {
  title: string;
  description: string;
  thumbnail: string;
  rating?: number;
  reviews?: number;
  priceRange?: string;
  emi?: string;
};

const ModelCommonHeadCard = ({
  title,
  description,
  thumbnail,
  rating,
  reviews,
  priceRange,
  emi,
}: Props) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const shortText = description?.slice(0, 200);

  const cardSchema = [
    rating &&
      reviews && {
        type: "rating",
        data: {
          rating: `⭐ ${rating}`,
          reviews: `(${reviews.toLocaleString()} Reviews)`,
        },
      },
    priceRange && {
      type: "price",
      data: {
        label: "Price Range",
        value: priceRange,
      },
    },
    emi && {
      type: "emi",
      data: {
        label: "Get EMI",
        value: emi,
      },
    },
  ].filter(Boolean);

  const renderSection = (section: any) => {
    switch (section.type) {
      case "rating":
        return (
          <div className="flex gap-2 mt-1 text-sm md:text-base font-bold">
            {section.data.rating}
            <Link href="">
              <span className="hover:underline font-normal cursor-pointer">
                {section.data.reviews}
              </span>
            </Link>
          </div>
        );

      case "price":
        return (
          <div>
            <p className="text-[#6C6354] text-sm">{section.data.label}</p>
            <h4 className="text-primary text-base sm:text-lg xl:text-xl font-bold">
              {section.data.value}
            </h4>
          </div>
        );

      case "emi":
        return (
          <p className="text-sm sm:text-base text-[#6C6354]">
            {section.data.label}{" "}
            <span className="font-semibold text-black">
              : {section.data.value}
            </span>
          </p>
        );

      default:
        return null;
    }
  };

  const DescriptionBlock = () => (
    <div className="text-sm text-[#6C6354]">
      <p className={isExpanded ? "" : "line-clamp-2"}>
        {isExpanded ? description : shortText + "..."}
      </p>
      {description?.length > 200 && (
        <span
          onClick={() => setIsExpanded(!isExpanded)}
          className="font-semibold underline cursor-pointer mt-1 inline-block"
        >
          {isExpanded ? "less" : "more"}
        </span>
      )}
    </div>
  );

  const ActionIcons = () => (
    <div className="flex gap-[6px]">
      <span className="cursor-pointer">
        <FaRegHeart />
      </span>
      <span className="cursor-pointer">
        <RiShareFill className="text-base" />
      </span>
    </div>
  );

  return (
    <section className="w-full mt-6 p-2 py-3 sm:py-6 sm:p-4 xl:p-6 border border-gray-50 bg-white shadow-sm rounded-lg md:rounded-xl">
      {/* ============ MOBILE LAYOUT ============ */}
      <div className="sm:hidden">
        {/* Title + icons */}
        <div className="flex justify-between items-start mb-2 gap-2">
          <h3 className="text-xl font-semibold leading-[150%]">{title}</h3>
          <ActionIcons />
        </div>

        {/* Description */}
        <DescriptionBlock />

        {/* Image + details */}
        <div className="flex gap-3 mt-4 items-start">
          {thumbnail && (
            <div className="aspect-[3/2] w-[130px] flex-shrink-0 relative">
              <CardLazyImage
                src={thumbnail}
                alt={title}
                isLcp
                aspectRatio="h-full w-full rounded-[6px]"
              />
            </div>
          )}

          <div className="flex flex-col gap-1 flex-1 min-w-0">
            {cardSchema.map((section, index) => (
              <React.Fragment key={index}>
                {renderSection(section)}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* ============ DESKTOP LAYOUT ============ */}
      <div className="hidden sm:flex justify-between items-center gap-10 max-md:flex-col">
        {/* Image */}
        {thumbnail && (
          <div className="h-[200px] aspect-[3/2] relative flex-shrink-0">
            <CardLazyImage
              src={thumbnail}
              alt={title}
              isLcp
              aspectRatio="h-full w-full rounded-[6px]"
            />
          </div>
        )}

        {/* Content */}
        <div className="w-full flex justify-between">
          <div className="w-full max-w-[920px] flex flex-col gap-2 md:gap-3 xl:gap-4">
            <div>
              <h3 className="text-xl sm:text-2xl xl:text-[28px] font-semibold leading-[150%]">
                {title}
              </h3>
              <DescriptionBlock />
            </div>

            {cardSchema.map((section, index) => (
              <React.Fragment key={index}>
                {renderSection(section)}
              </React.Fragment>
            ))}
          </div>

          <ActionIcons />
        </div>
      </div>
    </section>
  );
};

export default ModelCommonHeadCard;
