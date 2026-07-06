import Link from "next/link";
import React from "react";

const WriteReviewbtn = () => {
  return (
    <>
      <Link href="/write-your-review">
        <button className="bg-black text-white text-sm md:text-base font-semibold px-3 py-1.5 md:px-4 md:py-2 xl:px-8  rounded-full hover:bg-gray-700 transition-colors cursor-pointer">
          Write a Review
        </button>
      </Link>
    </>
  );
};

export default WriteReviewbtn;
