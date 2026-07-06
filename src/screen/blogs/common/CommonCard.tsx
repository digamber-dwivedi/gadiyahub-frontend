"use client";
import React from "react";
import { FaRegCalendarAlt } from "react-icons/fa";
import Link from "next/link";
import { CardLazyImage } from "@/components/comman";

interface CommonCardProps {
    imagePath: string;
    title: string;
    date?: string;
    description: string;
    link: string;
    className?: string; // extra classes
}

const CommonCard: React.FC<CommonCardProps> = ({
    imagePath,
    title,
    date,
    description,
    link,
    className = "",
}) => {
    return (
        <div
            className={`group bg-white mb-3 overflow-hidden hover:shadow-md transition-all duration-300 ${className}`}
        >
            {/* Image */}
            <div className="overflow-hidden">
                <CardLazyImage
                    src={imagePath}
                    alt={title}
                    className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                />
            </div>

            {/* Content */}
            <div className=" p-2 sm:p-5">
                {/* Date (show only if exists) */}
                {date && (
                    <div className="flex items-center text-red-500 text-xs sm:text-sm font-medium mb-2">
                        <FaRegCalendarAlt className="mr-2" />
                        {date}
                    </div>
                )}

                {/* Title */}
                <h3 className="sm:text-base text-sm md:text-lg font-semibold text-gray-800 group-hover:text-primary transition-colors duration-300 line-clamp-2">
                    {title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 text-xs sm:text-sm sm:mt-2 line-clamp-2">{description}</p>

                {/* Read More */}
                <Link
                    href={link}
                    className="inline-flex items-center mt-1 max-sm:text-sm sm:mt-3 text-primary font-medium hover:text-blue-800 transition-colors duration-300"
                >
                    Read More{" "}
                    <span className="ml-1 group-hover:translate-x-1 transition-transform">
                        →
                    </span>
                </Link>
            </div>
        </div>
    );
};

export default CommonCard;
