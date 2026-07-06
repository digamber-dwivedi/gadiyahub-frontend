"use client";
import React from "react";
import { CardLazyImageUsed } from "@/components/comman";
import Link from "next/link";

type Props = {
  image: string;
  title: string;
  link?: string;
  children?: React.ReactNode;
  tag?: React.ReactNode;
};

const UsedVehicleCardBase: React.FC<Props> = ({
  image,
  title,
  link,
  children,
  tag,
}) => {
  const hasLink = !link;

  const content = (
    <>
      <div className="relative w-full overflow-hidden bg-gray-50">
        <CardLazyImageUsed
          src={image}
          alt={title}
          isCardImage
          className="object-cover"
        />
        {tag && <div className="absolute bottom-2 right-2 z-10">{tag}</div>}
      </div>
      <div className="px-3 md:px-4 py-2">
        <h3 className="text-lg font-semibold text-gray-800 line-clamp-1">
          {title ? title : "N/A"}
        </h3>
        {children}
      </div>
    </>
  );

  return (
    <div className="bg-white rounded-2xl border-2 md:my-3 my-2 border-gray-200 hover:shadow-md transition duration-300 overflow-hidden group">
      {hasLink ? content : <Link href={link || ""}>{content}</Link>}
    </div>
  );
};

export default UsedVehicleCardBase;
