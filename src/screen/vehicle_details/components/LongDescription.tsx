"use client";

import Link from "next/link";
import { SectionWrapper } from "@/components/comman";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
import { PiCaretDoubleRightDuotone } from "react-icons/pi";
import { FaAngleDoubleRight } from "react-icons/fa";

const LongDescription = ({
  name,
  isLoading,
  description,
  slug, // page link ke liye slug pass karna hoga
}: {
  name: string;
  isLoading: boolean;
  description: string;
  slug?: string;
}) => {
  return (
    <SectionWrapper className="sm:mt-8 mt-5 sm:!p-5 border border-gray-200 bg-white rounded-xl shadow-sm">
      <h2 className="sm:text-2xl text-lg font-bold mb-4">
        <span className="text-primary">{isLoading ? "Loading..." : name}</span>{" "}
        {new Date().getFullYear()} GadiyaHub Expert Insights
      </h2>

      {/* Content Wrapper */}
      <div className="relative">
        <div
          className="blog-content max-h-[600px] overflow-hidden"
          dangerouslySetInnerHTML={{ __html: description }}
        />

        <div className="absolute bottom-0 left-0 w-full h-14 bg-gradient-to-t from-white to-transparent" />
      </div>

      <Link
        href={`/cars/${slug}/expert-insights`}
        className="inline-flex items-center font-bold text-xs text-primary hover:tracking-wider transition-all duration-300 mt-3"
      >
        Read More
        <FaAngleDoubleRight className="ml-1 mt-0.5" size={17} />
      </Link>
    </SectionWrapper>
  );
};

export default LongDescription;
