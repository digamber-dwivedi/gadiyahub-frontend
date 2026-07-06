"use client";

import type { NextPage } from "next";
import { useState, useMemo } from "react";
import { ratingPageData, reviewTabsData } from "./data/ratingData";
import RatingSummary from "./RatingSummary";
import ReviewCard from "./ReviewCard";
import Pagination from "./Pagination";
import BtnTabs from "@/components/ui/tabs/BtnTabs";

const REVIEWS_PER_PAGE = 10;

const ReviewMainSection: NextPage = () => {
  const { productName, overallRating, pros, cons, reviews } = ratingPageData;

  const [currentPage, setCurrentPage] = useState<number>(1);

  const totalPages = Math.ceil(reviews.length / REVIEWS_PER_PAGE);

  const paginatedReviews = useMemo(() => {
    const start = (currentPage - 1) * REVIEWS_PER_PAGE;
    const end = start + REVIEWS_PER_PAGE;
    return reviews.slice(start, end);
  }, [currentPage, reviews]);

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    document
      .getElementById("reviews-section")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const showingStart = (currentPage - 1) * REVIEWS_PER_PAGE + 1;
  const showingEnd = Math.min(currentPage * REVIEWS_PER_PAGE, reviews.length);

  return (
    <>
      <div className="w-full mx-auto py-4 flex flex-col gap-5 md:gap-8 pb-10 ">
        {/* Top summary card — never changes */}
        <RatingSummary
          productName={productName}
          overallRating={overallRating}
          pros={pros}
          cons={cons}
        />

        {/* Reviews section */}
        <div
          id="reviews-section"
          className="bg-white border border-gray-200 rounded-lg relative"
        >
          {/* ✅ Sirf yeh div sticky hai */}
          <div className=" bg-white px-4 py-3 border-b border-gray-100 sticky top-[44px] sm:top-[47px] z-40">
            <h2 className="sm:text-2xl text-lg font-semibold mb-3">
              <span className="text-primary">{productName}</span> Rating
            </h2>
            <BtnTabs tabs={reviewTabsData} />
          </div>

          {/* Review cards — only this changes on pagination */}
          <div className="p-3">
            {paginatedReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>

          {/* Pagination */}
          <Pagination
            totalPages={totalPages}
            currentPage={currentPage}
            onPageChange={handlePageChange}
          />

          {/* Dynamic count */}
          <p className="text-center text-xs sm:text-sm text-[#808080] pb-3">
            Showing {showingStart} – {showingEnd} of {reviews.length} Reviews
          </p>
        </div>
      </div>
    </>
  );
};

export default ReviewMainSection;
