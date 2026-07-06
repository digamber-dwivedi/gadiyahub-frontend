"use client";

import React from "react";
import Link from "next/link";

import { CardLazyImage } from "@/components/comman";
import { APP_ROUTES } from "@/shared/constants";
import { slugify } from "@/shared/utils/slugFormat";

interface BrandCardProps {
  name: string;
  logoPath: string;
  categoryName?: string;
}

const BrandCard: React.FC<BrandCardProps> = ({
  name,
  logoPath,
  categoryName,
}) => {
  const href = APP_ROUTES.NEW_VEHICLE_BRAND_PAGE(
    categoryName || "",
    slugify(name),
  );

  return (
    <Link href={href}>
      <div
        className="
          bg-white border-primary/50 border-2 border-solid p-2 rounded-xl
          flex flex-col items-center justify-center
          cursor-pointer transition-all duration-300 ease-in-out
          hover:border-primary hover:shadow-sm hover:scale-[1.01]
          overflow-hidden w-48 max-lg:w-42 max-sm:w-34
        "
      >
        <div
          className="
            lg:w-28 lg:h-28
            sm:h-23 h-[50px]
            w-[70px] sm:w-23
            relative flex items-center overflow-hidden rounded-xl
          "
        >
          <CardLazyImage
            src={logoPath}
            alt={name}
            responsiveSizes="
              (max-width: 640px) 100px,
              (max-width: 1024px) 150px,
              150px
            "
            className="!object-contain"
          />
        </div>

        <p
          className="
            mt-2 font-semibold text-xs sm:text-[15px]
            text-center text-gray-900 group-hover:text-primary truncate
          "
        >
          {name}
        </p>
      </div>
    </Link>
  );
};

export default BrandCard;
