"use client";
import React from "react";
import { FaRegCalendarAlt } from "react-icons/fa";
import { SectionHeading } from "@/components/ui/heading";
import { SectionWrapper, CardLazyImage } from "@/components/comman";
import Link from "next/link";

const blogsData = [
    {
        id: 1,
        image: "/assets/images/ic_home/sell-vehicle-bg.webp",
        title: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore",
        description:
            "Lorem ipsum dolor sit amet consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi",
        date: "12/09/2025",
    },
    {
        id: 2,
        image: "/assets/images/ic_home/sell-vehicle-bg.webp",
        title: "Top Bikes of 2025 That Are Trending in the Market",
        description:
            "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
        date: "12/09/2025",
    },
    {
        id: 3,
        image: "/assets/images/ic_home/sell-vehicle-bg.webp",
        title: "Why Electric Two Wheelers Are the Future of Urban Transport",
        description:
            "But I must explain to you how all this mistaken idea of denouncing pleasure and praising pain was born.",
        date: "12/09/2025",
    },
    {
        id: 4,
        image: "/assets/images/ic_home/sell-vehicle-bg.webp",
        title: "Luxury Meets Performance: The Best Sports Bikes of 2025",
        description:
            "Neque porro quisquam est qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit.",
        date: "12/09/2025",
    },
    {
        id: 5,
        image: "/assets/images/ic_home/sell-vehicle-bg.webp",
        title: "Affordable Commuter Bikes With Great Mileage",
        description:
            "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam.",
        date: "12/09/2025",
    },
    {
        id: 6,
        image: "/assets/images/ic_home/sell-vehicle-bg.webp",
        title: "Electric Two Wheeler Charging Infrastructure Expands",
        description:
            "Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur.",
        date: "12/09/2025",
    },
];

const TrendingVehicleBlogs = () => {
    return (
        <SectionWrapper className="!bg-white !border-0">
            {/* Heading */}
            <div className="mb-2 md:mb-10">
                <SectionHeading
                    title="Trending Two Wheeler Blogs"
                    subtitle="Explore More"
                    align="left"
                    showUnderline
                />
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 sm:gap-4 lg:gap-8">
                {blogsData.map((blog) => (
                    <div
                        key={blog.id}
                        className="flex flex-row items-center  overflow-hidden bg-white transition-shadow duration-300"
                    >
                        <div className=" max-w-[200px] w-[33.33%]">
                            {/* Image */}
                            <CardLazyImage
                                src={blog.image}
                                alt={blog.title}
                                className="w-full max-w-[200px] object-cover rounded-sm"
                            />
                        </div>

                        {/* Content */}
                        <div className="md:p-4 p-2 w-[66.66%]">
                            <h3 className="text-sm md:text-base sm:text-lg font-semibold text-gray-800 hover:text-primary transition-colors duration-300 line-clamp-1">
                                {blog.title}
                            </h3>
                            <p className="text-gray-600 text-xs sm:text-sm mt-1 sm:mt-2 line-clamp-2">
                                {blog.description}
                            </p>
                            <div className="flex items-center text-red-500 text-xs sm:text-sm font-medium mt-1 sm:mt-3">
                                <FaRegCalendarAlt className="mr-2" />
                                {blog.date}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-4">
                <Link href="#" className='text-primary max-sm:text-sm font-semibold'>View More Trending Vehicle Blogs »</Link>
            </div>
        </SectionWrapper>
    );
};

export default TrendingVehicleBlogs;
