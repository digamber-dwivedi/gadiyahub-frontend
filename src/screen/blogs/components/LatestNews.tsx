"use client";
import React from "react";
import { SectionHeading } from "@/components/ui/heading";
import { SectionWrapper, CustomSwiper } from "@/components/comman";
import CommonCard from "../common/CommonCard";
import { getBlogListByCategories } from "@/redux/services/blog";

type NewsUpdatesProps = {
    lang: string;
};

const LatestNews: React.FC<NewsUpdatesProps> = ({ lang }) => {
    // ✅ FIX: use RTK Query hook correctly
    const { data, isLoading, isError } = getBlogListByCategories({
        lang,
        categoryId: "e1774774-80fc-4096-9beb-7079b894b3d5",
    });

    // ✅ FIX: safely map API data to card props
    const newsData =
        Array.isArray(data?.data) && data.data.length > 0
            ? data.data.map((item: any, i: number) => ({
                id: item.id ?? i,
                thumbnailUrl: item.thumbnailUrl || "/assets/images/default-blog.jpg",
                createdDate: item.createdDate
                    ? new Date(item.createdDate).toLocaleDateString("en-IN")
                    : "—",
                title: item.content?.title || "Untitled Post",
                languageCode: item.content?.languageCode || "",
                preview: item.content?.preview || "No description available.",
                slug: item.slug || "#",
            }))
            : [];

    return (
        <SectionWrapper className="bg-gray-50">
            {/* Heading */}
            <div className="text-center mb-10">
                <SectionHeading
                    title="Latest News & Updates"
                    subtitle="Stay informed with our most recent articles and industry insights"
                    align="center"
                    showUnderline
                />
            </div>

            {/* Error state */}
            {isError && (
                <p className="text-center text-red-500 py-8">
                    Failed to load news updates.
                </p>
            )}

            {/* Empty state */}
            {!isLoading && !isError && newsData.length === 0 && (
                <p className="text-center text-gray-400 py-8">
                    No news updates available.
                </p>
            )}

            {/* ✅ FIX: Correct field mapping for CommonCard */}
            {!isLoading && !isError && newsData.length > 0 && (
                <CustomSwiper
                    data={newsData}
                    loading={false}
                    breakpoints={{
                        320: { slidesPerView: 1.2, spaceBetween: 10 },
                        374: { slidesPerView: 1.7, spaceBetween: 10 },
                        575: { slidesPerView: 2, spaceBetween: 15 },
                        768: { slidesPerView: 2.3, spaceBetween: 15 },
                        904: { slidesPerView: 3, spaceBetween: 20 },
                        1280: { slidesPerView: 4, spaceBetween: 30 },
                    }}
                    renderSlide={(item) => (
                        <CommonCard
                            key={item.id}
                            imagePath={item.thumbnailUrl} // ✅ FIX: Correct prop name
                            title={item.title}
                            date={item.createdDate}
                            description={item.preview}
                            link={`/allVehicle-blogs/blog-list/blog-details/${item.id}?contentType=1&lc=${item.languageCode}`}
                        />
                    )}
                />
            )}
        </SectionWrapper>
    );
};

export default LatestNews;
