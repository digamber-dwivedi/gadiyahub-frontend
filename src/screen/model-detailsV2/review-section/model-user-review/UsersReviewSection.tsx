"use client";

import type { NextPage } from "next";
import { ratingPageData, reviewTabsData } from "./data/ratingData";
import RatingSummary from "./RatingSummary";
import ReviewCard from "./ReviewCard";
import BtnTabs from "@/components/ui/tabs/BtnTabs";
import CustomEmblaSwiper from "@/components/comman/swiper/CustomEmblaSwiper";
import StarRating from "./StarRating";
import WriteReviewbtn from "./common/WriteReviewbtn";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MdOutlineReviews } from "react-icons/md";

const UsersReviewSection: NextPage = () => {
  const pathname = usePathname();

  const segments = pathname.split("/");
  const category = segments[1] || "";
  const model = segments[2] || "";

  const basePath = category && model ? `/${category}/${model}` : pathname;
  const { productName, overallRating, reviews } = ratingPageData;

  const viewAllCard = (
    <Link
      href={`${basePath}/user-review`}
      className=" group w-[250px] sm:w-[300px] bg-gray-100 border-[2px] border-dashed border-primary  rounded-lg shadow hover:shadow-sm transition-all duration-300 overflow-hidden flex items-center justify-center h-full min-h-[120px] cursor-pointer"
    >
      <div className="text-sm font-semibold text-primary text-center inline-flex flex-col items-center">
        <span>
          <MdOutlineReviews className="text-primary text-lg " />
        </span>
        View All User Review
      </div>
    </Link>
  );

  return (
    <>
      <div className="w-full mx-auto py-4 flex flex-col gap-5 md:gap-8">
        {/* Reviews section */}
        <div
          id="reviews-section"
          className="bg-white border border-gray-200 rounded-lg relative"
        >
          {/* Header with title + WriteReviewbtn */}
          <div className="px-3 sm:px-4 pt-4 sm:pt-5  flex flex-col gap-4">
            <div className="flex max-sm:flex-col gap-3 sm:items-center justify-between ">
              <h2 className="text-xl md:text-2xl font-semibold leading-[140%]">
                {productName} Rating
              </h2>
              <WriteReviewbtn />
            </div>

            {/* Score + Stars + Review Count */}
            <div className="flex sm:items-center  max-sm:flex-col   gap-2">
              <h2 className="text-base sm:text-lg font-semibold text-gray-900 leading-none max-sm:mb-1">
                {overallRating.score}
              </h2>
              <StarRating score={overallRating.score} size="md" />
              <p className="text-xs sm:text-sm font-medium text-black/80 mt-1 mb-2">
                Based on {overallRating.totalRatings.toLocaleString()} reviews
              </p>
            </div>
          </div>

          {/* Sticky Tabs */}
          <div className="bg-white px-3 sm:px-4 py-3 border-b border-gray-100 sticky top-[44px] sm:top-[46px] z-40">
            <BtnTabs tabs={reviewTabsData} />
          </div>

          {/* Swiper */}
          <div className="p-3">
            <CustomEmblaSwiper
              data={reviews.slice(0, 4)}
              navigation={true}
              extraSlide={viewAllCard}
              renderSlide={(review) => (
                <div className="w-[320px] sm:w-[350px] lg:w-[380px] shrink-0 h-full">
                  <ReviewCard review={review} />
                </div>
              )}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default UsersReviewSection;
