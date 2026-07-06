import React from "react";
import SearchSection from "./SearchSection";

const DealersHeroSection = () => {
  return (
    <section className="bg-[url('/assets/images/dealer_hero_bg_img.png')] bg-cover bg-center bg-no-repeat min-h-[400px] sm:min-h-[500px] pt-10 sm:pt-0 sm:flex items-center justify-center relative pb-20 sm:pb-24 px-4">
      <div className="max-w-[1280px] w-full mx-auto">
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-snug sm:leading-[140%]">
          Find the Right <br className="hidden lg:block" />
          <span className="text-[#FF6B00]">All Dealers</span> Near You
        </h1>

        <p className="text-white/80 text-sm sm:text-base max-w-xl mx-auto sm:mx-0">
          Search authorized dealers by brand, location, and category. Experience
          the art of automotive acquisition.
        </p>
      </div>

      {/* Search Section */}
      <div className="absolute bottom-[-130px] sm:bottom-[-50px] pr-4 sm:px-4 lg:px-0">
        <SearchSection
          bgColor="rgba(255,255,255,0.6)"
          width="1536px"
          backdropBlur="20px"
        />
      </div>
    </section>
  );
};

export default DealersHeroSection;
