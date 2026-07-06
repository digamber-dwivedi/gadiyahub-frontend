"use client";
import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

import LatestNews from "./components/LatestNews";
import { SectionWrapper } from "@/components/comman";
import CategoryBlogs from "./components/CategoryBlogs";
import ElectricVehicleBlogs from "./components/ElectricVehicleBlogs";
import NewsSection from "./components/NewsSection";
import TopSellingVecNews from "./components/TopSellingVecNews";
import UpcomingBlog from "./components/UpcomingBlog";
import TrendingVehicleBlogs from "./components/TrendingVehicleBlogs";
import { BlogSearchParams } from "@/redux/services/blog/types";
import Blogheader from "./components/Blogheader";
import LanguagePopup from "./components/LanguagePopup";

const BlogsHome = () => {
    const pathname = usePathname();
    const [activeCategory, setActiveCategory] = useState("twoWheeler");
    const [showLangPopup, setShowLangPopup] = useState(false);
    const [searchParams, setSearchParams] = useState<BlogSearchParams>({
        ContentLang: "en",
        SearchTerm: "",
    });

    const categories = [
        { id: "twoWheeler", label: "Two Wheeler" },
        { id: "threeWheeler", label: "Three Wheeler" },
        { id: "fourWheeler", label: "Four Wheeler" },
        { id: "commercial", label: "Commercial" },
        { id: "construction", label: "Construction" },
        { id: "buses", label: "Buses" },
        { id: "tractors", label: "Tractors" },
    ];

    // Show popup on first visit
    useEffect(() => {
        const savedLang = localStorage.getItem("selectedLanguage");
        if (pathname === "/allVehicle-blogs" && !savedLang) {
            setShowLangPopup(true);
        } else if (savedLang) {
            setSearchParams((prev) => ({ ...prev, ContentLang: savedLang }));
        }
    }, [pathname]);

    const handleSearch = (p: { ContentLang: string; SearchTerm?: string }) => {
        const filteredParams = Object.fromEntries(
            Object.entries(p).filter(([, value]) => value !== "")
        ) as { ContentLang: string; SearchTerm?: string };

        setSearchParams(filteredParams);
    };

    const handleLanguageSelect = (lang: string) => {
        localStorage.setItem("selectedLanguage", lang);
        setSearchParams((prev) => ({ ...prev, ContentLang: lang }));
        setShowLangPopup(false);
    };

    return (
        <>
            {/* Language Popup + Button */}
            <LanguagePopup
                show={showLangPopup}
                onSelect={handleLanguageSelect}
                onClose={() => setShowLangPopup(false)}
                onOpen={() => setShowLangPopup(true)}
            />
            {/* Blog Header */}
            <Blogheader bgImage="/assets/ic_blog/bg-home.png" onSearch={handleSearch} />
            {/* Blog Sections */}
            <LatestNews lang={searchParams.ContentLang} />

            <SectionWrapper className="!bg-white !border-0 !border-b border-gray-200">
                <h2 className="text-lg md:text-xl lg:text-3xl font-bold text-center text-primary mb-2 md:mb-6">
                    All Category Blogs
                </h2>

                <div className="flex flex-nowrap overflow-auto lg:justify-center gap-2 md:gap-4">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`px-3 sm:px-5 py-2 rounded-full text-xs sm:text-sm whitespace-nowrap font-medium transition-all ${activeCategory === cat.id
                                    ? "bg-primary text-white shadow-md"
                                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                                }`}
                        >
                            {cat.label}
                        </button>
                    ))}
                </div>
            </SectionWrapper>

            <CategoryBlogs />
            <NewsSection />
            <TopSellingVecNews />
            <ElectricVehicleBlogs />
            <UpcomingBlog />
            <TrendingVehicleBlogs />
        </>
    );
};

export default BlogsHome;