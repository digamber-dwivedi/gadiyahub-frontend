"use client";
import React from "react";
import Link from "next/link";
import { CardLazyImage } from "@/components/comman";

type Props = {
  src?: string;
  label: string;
  links?: string;
};

const Thumbnail: React.FC<Props> = ({ src, label, links }) => {
  return (
    <div className="relative cursor-pointer w-20 xl:h-17 sm:h-15 h-12 rounded-md overflow-hidden border-2 border-gray-500 bg-black/90">
      <Link href={links || ""}>
        <CardLazyImage
          src={src || ""}
          alt={label}
          wrapperClass="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 flex items-center justify-center px-2 text-center">
          <span className="text-white font-semibold text-xs sm:text-[13px]">
            {label}
          </span>
        </div>
      </Link>
    </div>
  );
};

export default Thumbnail;
