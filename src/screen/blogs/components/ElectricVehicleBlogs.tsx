"use client";

import React from "react";
import Link from "next/link";
import {
  SectionWrapper,
  CustomSwiper,
  CardLazyImage,
} from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";
import { FaRegCalendarAlt } from "react-icons/fa";

interface BlogItem {
  id: number;
  imagePath: string;
  date: string;
  title: string;
  description: string;
  link: string;
}

const blogData: BlogItem[] = [
  {
    id: 1,
    imagePath: "/assets/ic_rta/truck-tax.png",
    date: "12/09/2025",
    title: "Electric Bike Revolution: Future of Mobility",
    description:
      "Experience the ultimate in comfort and technology with the latest luxury vehicles.",
    link: "#",
  },
  {
    id: 2,
    imagePath: "/assets/ic_rta/truck-tax.png",
    date: "11/09/2025",
    title: "Top 5 Electric Two Wheelers You Must Try in 2025",
    description:
      "From affordability to performance, discover the most popular EVs today.",
    link: "#",
  },
  {
    id: 3,
    imagePath: "/assets/ic_rta/truck-tax.png",
    date: "10/09/2025",
    title: "Government Policies Driving EV Adoption in India",
    description:
      "Learn how new subsidies and policies are making EVs more accessible.",
    link: "#",
  },
];

const ElectricVehicleBlogs = () => {
  return (
    <SectionWrapper className="bg-gray-50 rounded-xl">
      {/* Heading */}
      <SectionHeading
        title="Electric Two Wheeler Blogs"
        subtitle="Stay updated with the latest insights and trends in the EV world"
        align="center"
        showUnderline
      />

      {/* Blog Swiper */}
      <CustomSwiper
        data={blogData}
        loading={false}
        breakpoints={{
          320: { slidesPerView: 1.1, spaceBetween: 15 },
          640: { slidesPerView: 2, spaceBetween: 20 },
          1024: { slidesPerView: 3, spaceBetween: 25 },
        }}
        renderSlide={(item) => (
          <div className="relative group overflow-hidden shadow-md h-[300px] sm:h-[430px] rounded-xl">
            {/* Blog Image */}
            <CardLazyImage
              src={item.imagePath}
              alt={item.title}
              className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
            />

            {/* Overlay */}
            <div
              className="
                absolute inset-0 
                bg-gradient-to-t from-[#1f2738e6] via-[#1f2738cc] to-transparent
                flex flex-col justify-end p-3 sm:p-5
                opacity-100 sm:opacity-0 sm:group-hover:opacity-100
                transition-opacity duration-500
              "
            >
              {/* Date */}
              <div className="flex items-center text-primary text-xs sm:text-sm mb-2 sm:mb-6 bg-white font-bold rounded-full w-fit px-3 py-1 shadow-md">
                <FaRegCalendarAlt className="mr-2 text-primary" />
                {item.date}
              </div>

              {/* Title */}
              <h3 className="text-sm sm:text-lg md:text-xl font-bold text-white mb-2 line-clamp-2">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-gray-100 text-xs sm:text-sm line-clamp-3 mb-2 sm:mb-6">
                {item.description}
              </p>

              {/* Read More */}
              <Link
                href={item.link}
                className="mt-2 max-sm:text-sm inline-block hover:bg-white hover:text-primary sm:px-5 p-2 sm:py-3 font-medium bg-transparent border-2 text-center border-white text-white rounded-full hover:shadow-lg transition-all"
              >
                Read More »
              </Link>
            </div>
          </div>
        )}
      />

      {/* CTA Button */}
      <div className="flex justify-center mt-4 sm:mt-8">
        <Link
          href="#"
          className="sm:px-6 p-2 max-sm:text-sm sm:py-3 rounded-full bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-lg transition-all"
        >
          View More Electric Two Wheeler Blogs »
        </Link>
      </div>
    </SectionWrapper>
  );
};

export default ElectricVehicleBlogs;
