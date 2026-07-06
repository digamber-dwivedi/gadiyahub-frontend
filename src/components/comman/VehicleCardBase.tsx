"use client";
import React from "react";
import { CardLazyImage } from "@/components/comman";
import Link from "next/link";

type Props = {
  image: string;
  title: string;
  link?: string;
  imgLink?: string;
  children?: React.ReactNode;
  tag?: React.ReactNode;
};

const VehicleCardBase: React.FC<Props> = ({
  image,
  title,
  link,
  imgLink,
  children,
  tag,
}) => {
  const hasLink = !link;

  const content = (
    <>
      <div className="relative w-full overflow-hidden bg-gray-50">
        {imgLink ? (
          <Link href={imgLink} className="block">
            <CardLazyImage
              src={image}
              alt={title}
              isCardImage
              className="object-cover"
            />
          </Link>
        ) : (
          <CardLazyImage
            src={image}
            alt={title}
            isCardImage
            className="object-cover"
          />
        )}
        {tag && <div className="absolute top-2 left-2 z-10">{tag}</div>}
      </div>
      <div className="px-3 md:px-4 py-2">
        <h3 className="lg:text-lg  text:md font-semibold text-gray-900 truncate transition-colors duration-300 group-hover:text-primary">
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

export default VehicleCardBase;
