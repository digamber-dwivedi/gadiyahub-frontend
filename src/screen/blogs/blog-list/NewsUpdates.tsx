"use client";
import React from "react";
import { CardLazyImage, SectionWrapper } from "@/components/comman";
import { FaRegCalendarAlt } from "react-icons/fa";
import { getBlogListByCategories } from "@/redux/services/blog";
import { formatDateString } from "@/shared/utils";
import Link from "next/link";

type NewsUpdatesProps = {
  lang: string;
};

const NewsUpdates: React.FC<NewsUpdatesProps> = ({ lang }) => {
  // ✅ Fetch API data based on selected language
  const { data, isLoading, isError } = getBlogListByCategories({
    lang,
    categoryId: "e1774774-80fc-4096-9beb-7079b894b3d5",
  });

  const newsList =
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
    <SectionWrapper className="!border-0 !bg-white">
      <h2 className="text-lg md:text-xl lg:text-2xl font-semibold mb-3 md:mb-6 text-primary">
        Latest News
      </h2>

      {/* Loading state */}
      {isLoading && (
        <p className="text-center text-gray-500 py-8">Loading latest news...</p>
      )}

      {/* Error state */}
      {isError && (
        <p className="text-center text-red-500 py-8">
          Failed to load news updates.
        </p>
      )}

      {/* Empty state */}
      {!isLoading && !isError && newsList.length === 0 && (
        <p className="text-center text-gray-400 py-8">
          No news updates available.
        </p>
      )}

      {/* News Grid */}
      {!isLoading && !isError && newsList.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4">
          {newsList.map((item: any) => (
            <div
              key={item.id}
              className="bg-white md:rounded-2xl md:border border-[#00000033]
                         md:shadow-[0px_23px_46.7px_0px_#0000000A] overflow-hidden 
                         flex lg:flex-col flex-row"
            >
              <div className="relative max-lg:w-[33.33%]">
                <CardLazyImage
                  src={item.thumbnailUrl}
                  alt={item.title}
                  className="w-full h-full object-cover md:rounded-l-2xl"
                />
                <div
                  className="absolute top-3 right-3 flex items-center gap-2 bg-white 
                             px-3 py-1 rounded-md text-xs md:text-sm shadow max-md:hidden"
                >
                  <FaRegCalendarAlt className="text-gray-600" />
                  <span>{formatDateString(item.createdDate)}</span>
                </div>
              </div>

              <div className="max-md:p-2 lg:p-4 max-lg:w-[66.66%] flex flex-col justify-center">
                <h3 className="font-bold text-sm lg:text-lg mb-2 line-clamp-2">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-xs md:text-sm mb-1 md:mb-3 line-clamp-2">
                  {item.preview}
                </p>
                <Link
                  href={`/allVehicle-blogs/blog-list/blog-details/${item.id}?lc=${item.languageCode}`}
                  className="text-primary font-medium flex items-center 
                             max-md:text-sm gap-2 hover:underline"
                >
                  Read More <span>→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </SectionWrapper>
  );
};

export default NewsUpdates;
