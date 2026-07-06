"use client";

import React, { useState } from "react";
import { FaQuoteLeft, FaRegCalendarAlt } from "react-icons/fa";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import { SectionHeading } from "@/components/ui/heading";
import { SectionWrapper, CardLazyImage } from "@/components/comman";
import Link from "next/link";
import { FaChevronUp, FaChevronDown } from "react-icons/fa";

interface NewsItem {
    id: number;
    quote: string;
    author: string;
    imagePath: string;
    title: string;
    date: string;
}

const newsData: NewsItem[] = [
    {
        id: 1,
        quote:
            "As an real estate investor and operator, I have been thoroughly impressed with the level of professionalism and attention to detail demonstrated by the team. The entire process, from initial consultation to project completion, was seamless and stress-free.",
        author: "John Doe",
        imagePath: "/assets/images/ic_home/sell-vehicle-bg.webp",
        title: "Lorem ipsum dolor sit amet",
        date: "12/09/2025",
    },
    {
        id: 2,
        quote:
            "The service exceeded our expectations. Every interaction was handled with utmost care and transparency. I couldn’t have asked for a better experience.",
        author: "Jane Smith",
        imagePath: "/assets/images/ic_home/sell-vehicle-bg.webp",
        title: "Best Experience With Our Vehicles",
        date: "11/09/2025",
    },
    {
        id: 3,
        quote:
            "From start to finish, the process was smooth. The attention to detail and customer-centric approach made us feel valued and respected.",
        author: "Michael Brown",
        imagePath: "/assets/images/ic_home/sell-vehicle-bg.webp",
        title: "Customer First: Our Promise",
        date: "10/09/2025",
    },
    {
        id: 4,
        quote:
            "I would highly recommend this to anyone looking for quality and professionalism. Truly a world-class experience.",
        author: "Alice Johnson",
        imagePath: "/assets/images/ic_home/sell-vehicle-bg.webp",
        title: "Premium Services for Everyone",
        date: "09/09/2025",
    },
];

const NewsSection = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <SectionWrapper className="bg-gray-50 rounded-2xl">
            {/* Heading */}
            <div className="text-center mb-4 md:mb-10">
                <SectionHeading
                    title="News"
                    subtitle=""
                    align="center"
                    showUnderline
                />
                <p className="text-gray-600 max-w-2xl mx-auto max-sm:text-xs max-md:text-sm">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                    eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
                    minim veniam,
                </p>
            </div>

            {/* Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Left Side - Vertical Swiper Quotes */}
                <div className="relative lg:h-[550px] lg:max-w-[700px] flex gap-5 items-center justify-between flex-row-reverse">
                    <Swiper
                        modules={[Navigation, Autoplay]}
                        direction={"horizontal"}
                        navigation={{
                            nextEl: ".swiper-button-next-news",
                            prevEl: ".swiper-button-prev-news",
                        }}
                        slidesPerView={3}
                        spaceBetween={20}
                        speed={800}
                        autoplay={{
                            delay: 5000,
                            disableOnInteraction: false,
                        }}
                        breakpoints={{
                            320: { slidesPerView: 1.2, spaceBetween: 10, centeredSlides: false, },
                            374: { slidesPerView: 1.4, spaceBetween: 10, },
                            575: { slidesPerView: 2, spaceBetween: 15, centeredSlides: true, },
                            768: { slidesPerView: 2.3, spaceBetween: 15 },
                            1024: {
                                direction: "vertical",
                                slidesPerView: 3,
                                centeredSlides: true,
                            },

                        }}
                        onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
                        className="h-full"
                    >
                        {newsData.map((item, index) => (
                            <SwiperSlide key={item.id}>
                                {({ isActive }) => (
                                    <div
                                        className={`p-2 sm:p-3 lg:p-6 rounded-xl w-[100%] shadow-md transition-all max-lg:flex flex-col-reverse duration-500 ${isActive
                                            ? "bg-white shadow-lg border-2 border-primary"
                                            : "bg-gray-100 opacity-50 scale-95"
                                            }`}
                                    >
                                        <div className="">
                                            <FaQuoteLeft
                                                className={`text-2xl max-lg:hidden mb-3 ${isActive ? "text-primary" : "text-gray-400"
                                                    }`}
                                            />
                                            <p
                                                className={`text-xs sm:text-sm line-clamp-3 sm:leading-relaxed ${isActive ? "text-gray-800" : "text-gray-500"
                                                    }`}
                                            >
                                                {item.quote}
                                            </p>
                                            <Link
                                                href={"#"}
                                                className={`mt-3 block cursor-pointer text-sm font-semibold ${isActive ? "text-primary" : "text-gray-400"
                                                    }`}
                                            >
                                                — Read More
                                            </Link>
                                        </div>

                                        {/* Extra content (only show on small screens) */}
                                        <div className="block lg:hidden">
                                            <CardLazyImage
                                                src={item.imagePath}
                                                alt={item.title}
                                                className="w-full h-[200px] rounded-xl object-cover"
                                            />
                                            <h3 className="text-sm sm:text-base font-bold text-gray-800 mt-2 line-clamp-1">
                                                {item.title}
                                            </h3>
                                            <p className="text-xs sm:text-sm font-semibold text-primary mt-1 inline-flex items-center">
                                                <FaRegCalendarAlt className="mr-2" /> {item.date}
                                            </p>
                                        </div>
                                    </div>
                                )}
                            </SwiperSlide>
                        ))}
                    </Swiper>

                    <div className="lg:relative z-10 flex flex-col lg:flex-col items-center lg:items-center justify-between w-full lg:w-auto mt-4 absolute">
                        {/* Prev Button */}
                        <button
                            className="
      swiper-button-prev-news 
      bg-primary text-white p-2 rounded-full shadow-md hover:bg-primary-dark transition-colors
      absolute lg:static
      left-0 lg:left-auto
      top-1/2 lg:top-auto
      -translate-y-1/2 lg:translate-y-0
      -rotate-90 lg:rotate-0
    "
                        >
                            <FaChevronUp className="text-lg" />
                        </button>

                        {/* Next Button */}
                        <button
                            className="
      swiper-button-next-news 
      bg-primary text-white p-2 rounded-full shadow-md hover:bg-primary-dark transition-colors
      absolute lg:static
      right-0 lg:right-auto
      top-1/2 lg:top-auto
      -translate-y-1/2 lg:translate-y-0
      -rotate-90 lg:rotate-0
    "
                        >
                            <FaChevronDown className="text-lg" />
                        </button>
                    </div>
                </div>

                {/* Right Side - Dynamic Card (hidden on small screens) */}
                <div className="hidden lg:block bg-white rounded-2xl shadow-md overflow-hidden transition-all duration-500 p-4 max-w-[600px]">
                    <CardLazyImage
                        src={newsData[activeIndex].imagePath}
                        alt={newsData[activeIndex].title}
                        className="w-full md:h-[300px] rounded-2xl object-cover"
                    />
                    <div className="p-5 text-center">
                        <h3 className="text-lg font-bold text-gray-800">
                            {newsData[activeIndex].title}
                        </h3>
                        <p className="text-base font-semibold text-primary mt-2 inline-flex items-center">
                            <FaRegCalendarAlt className="mr-2" />{" "}
                            {newsData[activeIndex].date}
                        </p>
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
};

export default NewsSection;
