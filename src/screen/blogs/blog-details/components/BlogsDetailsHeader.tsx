"use client";
import { SectionWrapper } from "@/components/comman";
import React from "react";
import { FiChevronDown } from "react-icons/fi";

const BlogsDetailsHeader = () => {
  return (
    <SectionWrapper className="relative w-full !bg-white !border-0 !my-0 overflow-hidden">
      {/* Background Section */}
      <div className="sm:h-[60vh] min-h-[48vh] flex flex-col justify-center items-center text-center sm:px-6 rounded-b-2xl">
        <div className="relative z-10 max-w-5xl mx-auto">
          <span className="inline-block bg-[#F1F1F1] text-xs md:text-sm font-semibold px-4 py-1 rounded-full uppercase tracking-wide">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Two Wheeler Blogs
            </span>
          </span>
          <h1 className="max-[470px]:text-lg text-2xl sm:text-3xl lg:text-5xl font-extrabold text-primary mt-2 sm:mt-4 leading-tight">
            The Ultimate Guide to Choosing the Best{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Two-Wheeler
            </span>{" "}
            for Your Ride
          </h1>
          <p className="text-gray-600 mt-2 sm:mt-4 text-xs sm:text-base lg:text-lg leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Velit
            assumenda corrupti odit neque asperiores temporibus reprehenderit
            voluptatem qui earum doloremque enim illo magnam? Dolore sunt
            corporis velit.
          </p>
          {/* Scroll Down */}
          <div className="mt-4 sm:mt-8 flex justify-center">
            <a
              href="#blog-content"
              className="flex flex-col items-center text-primary animate-bounce"
            >
              <span className="text-sm font-semibold">Scroll Down</span>
              <FiChevronDown className="h-6 w-6 mt-1" />
            </a>
          </div>
        </div>
      </div>

      {/* Overlapping Image */}
      <div className="relative flex justify-center sm:-mt-16 z-20">
        <img
          src="/assets/ic_blog/demo-img.png"
          alt="Blog Preview"
          className="w-full md:w-2/3 lg:w-1/2 rounded-2xl shadow-2xl border-4 border-white"
        />
      </div>
    </SectionWrapper>
  );
};

export default BlogsDetailsHeader;
