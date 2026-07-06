"use client";
import React, { useEffect } from "react";
import { CardLazyImage, SectionWrapper } from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";
import { BlogSearchParams } from "@/redux/services/blog/types";
import { formatDateString } from "@/shared/utils";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";
import { getBlogSearch } from "@/redux/services/blog";

interface ListCardProps {
  searchParams: BlogSearchParams;
}

const ListCard: React.FC<ListCardProps> = ({ searchParams }) => {
  const { data, isLoading, isError, refetch } = getBlogSearch(searchParams);

  if (isLoading)
    return <p className="text-center text-gray-500">Loading blogs...</p>;
  if (isError || !data?.data?.length)
    return <p className="text-center text-gray-500">No blogs found.</p>;
  return (
    <SectionWrapper className="!bg-white !border-0">
      <SectionHeading title="Vehicle Blogs List" subtitle="" />
      <div className="space-y-3 md:space-y-6">
        {data.data.map((item: any) => (
          <div
            key={item.id}
            className="flex flex-col sm:flex-row border border-[#00000033] rounded-tl-2xl overflow-hidden shadow p-2 sm:p-4"
          >
            <div className="md:w-1/3 w-full max-h-[300px]">
              <CardLazyImage
                src={item.thumbnailUrl}
                alt={item.content.title}
                className="w-full md:h-full object-cover rounded-tl-2xl"
              />
            </div>
            <div className="md:w-2/3 w-full p-2 md:p-6 flex flex-col justify-center">
              <p className="text-red-500 text-sm font-medium mb-2">
                {formatDateString(item.createdDate)}
              </p>
              <h2 className="text-lg font-bold mb-2 line-clamp-2">
                {item.content.title}
              </h2>
              <p className="text-gray-600 mb-4 line-clamp-2">
                {item.content.preview}
              </p>
              <Link
                href={`/allVehicle-blogs/blog-list/blog-details/${item.id}?contentType=1&lc=${item.content.languageCode}`}
                className="inline-flex items-center gap-2 p-2 px-6 py-3 bg-primary text-white font-medium rounded-full shadow hover:bg-primary/90 transition w-max"
              >
                Read More <FaArrowRight />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default ListCard;
