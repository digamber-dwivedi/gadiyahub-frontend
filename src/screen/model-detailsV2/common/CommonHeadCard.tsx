"use client";
import { CardLazyImage } from "@/components/comman";
import type { ModelSpecsApiHeader } from "@/v2/domains/newVehicle/types/specs.types";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { FaRegHeart } from "react-icons/fa";
import { RiShareFill } from "react-icons/ri";

type Props = {
  title?: string;
  description?: string;
  header?: ModelSpecsApiHeader;
};

// "51109.00/Month" -> "₹51,109/Month"
const formatEmi = (emi?: string): string => {
  if (!emi) return "";
  const [amountStr, period] = emi.split("/");
  const amount = parseFloat(amountStr);
  if (isNaN(amount)) return "";
  const formatted = new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 0,
  }).format(amount);
  return `₹${formatted}${period ? `/${period}` : ""}`;
};

const CommonHeadCard = ({ title, description, header }: Props) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showReadMore, setShowReadMore] = useState(false);
  const descriptionRef = useRef<HTMLParagraphElement>(null);

  // header ko priority, props ko fallback
  const finalTitle = header?.modelName ?? title ?? "";
  const finalDescription = header?.description ?? description ?? "";

  useEffect(() => {
    const element = descriptionRef.current;

    if (element) {
      setShowReadMore(element.scrollHeight > element.clientHeight);
    }
  }, [finalDescription, isExpanded]);

  const cardSchema = [
    {
      type: "rating",
      data: {
        rating: header?.rating ?? 0,
        reviewCount: header?.reviewCount ?? 0,
      },
    },
    {
      type: "price",
      data: {
        label: "Price Range",
        value: header?.priceRange ?? "—",
      },
    },
    {
      type: "emi",
      data: {
        label: "Get EMI",
        value: formatEmi(header?.emi_Start),
      },
    },
  ];

  const renderSection = (section: any) => {
    switch (section.type) {
      case "rating":
        return (
          <div className="flex gap-2 mt-1 text-sm md:text-base font-bold">
            {section.data.rating > 0 ? (
              <>
                ⭐ {section.data.rating}
                <Link href="">
                  <span className="hover:underline font-normal cursor-pointer">
                    ({section.data.reviewCount.toLocaleString("en-IN")} Reviews)
                  </span>
                </Link>
              </>
            ) : null}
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
        return section.data.value ? (
          <p className="text-sm sm:text-base text-[#6C6354]">
            {section.data.label}{" "}
            <span className="font-semibold text-black">
              : {section.data.value}
            </span>
          </p>
        ) : null;

      default:
        return null;
    }
  };

  // Description block (reusable)
  const DescriptionBlock = () => (
    <div className="text-sm text-[#6C6354]">
      <p ref={descriptionRef} className={isExpanded ? "" : "line-clamp-2"}>
        {finalDescription}
      </p>

      {showReadMore && (
        <span
          onClick={() => setIsExpanded(!isExpanded)}
          className="font-semibold underline cursor-pointer text-[#6C6354] mt-1 inline-block"
        >
          {isExpanded ? "Read Less" : "Read More"}
        </span>
      )}
    </div>
  );

  // Action icons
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
      {/* ============ MOBILE LAYOUT (below sm) ============ */}
      <div className="sm:hidden">
        {/* Title + icons */}
        <div className="flex justify-between items-start mb-2 gap-2">
          <h3 className="text-xl font-semibold leading-[150%]">{finalTitle}</h3>
          <ActionIcons />
        </div>

        {/* Description with Read More */}
        <DescriptionBlock />

        {/* Image + pricing details in one row */}
        <div className="flex gap-3 mt-4 items-start">
          <div className="aspect-[3/2] w-[130px] flex-shrink-0 relative">
            <CardLazyImage
              src={header?.thumbnail || ""}
              alt={header?.modelName || "Model Image"}
              isLcp
              aspectRatio="h-full w-full rounded-[6px]"
            />
          </div>

          <div className="flex flex-col gap-1 flex-1 min-w-0">
            {cardSchema.map((section, index) => (
              <React.Fragment key={index}>
                {renderSection(section)}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>

      {/* ============ DESKTOP LAYOUT (sm and above) ============ */}
      <div className="hidden sm:flex justify-between items-center gap-10 max-md:flex-col">
        {/* Image */}
        <div className="h-[200px] aspect-[3/2] relative flex-shrink-0">
          <CardLazyImage
            src={header?.thumbnail || ""}
            alt={header?.modelName || "Model Image"}
            isLcp
            aspectRatio="h-full w-full rounded-[6px]"
          />
        </div>

        {/* Content */}
        <div className="w-full flex justify-between">
          <div className="w-full max-w-[920px] flex flex-col gap-2 md:gap-3 xl:gap-4">
            <div>
              <h3 className="text-xl sm:text-2xl xl:text-[28px] font-semibold leading-[150%]">
                {finalTitle}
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

export default CommonHeadCard;
