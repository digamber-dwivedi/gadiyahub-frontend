"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow } from "swiper/modules";
import { useUsedCategories } from "@/redux/services/new_vehicle";
import { CardLazyImage, SectionWrapper } from "@/components/comman";
import { texts } from "@/shared/ui-texts/texts";
import Link from "next/link";
import { APP_ROUTES } from "@/shared/constants";

type Category = {
  id: number;
  name: string;
  imagePath: string;
};

const CategorySlider = () => {
  const { used, category } = texts.home.sections.usedVehicles;
  const usedCat = useUsedCategories();

  const categories: (Category | undefined)[] = usedCat.isLoading
    ? Array.from({ length: 10 })
    : usedCat.data?.data || [];

  return (
    <SectionWrapper className="mx-auto box-border">
      <div className="text-center mb-6">
        <h2 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-gray-900">
          <span className="text-primary">{used} </span>
          {category}
        </h2>
        <div className="mt-1 sm:w-36 w-24  h-0.5  mx-auto bg-primary rounded-full"></div>
      </div>

      <Swiper
        effect="coverflow"
        centeredSlides={true}
        slidesPerView="auto"
        autoplay={{ delay: 2000 }}
        spaceBetween={50}
        loop={true}
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 70,
          modifier: 2.5,
        }}
        modules={[EffectCoverflow, Autoplay]}
        className="mx-auto p-2"
      >
        {categories.map((cat, index) => (
          <SwiperSlide
            key={cat?.id ?? index}
            className="max-w-[230px] sm:max-w-2xs lg:mx-w-sm cursor-pointer"
          >
            <div className="group relative bg-gray-200 rounded-lg shadow-sm overflow-hidden border-4 border-white hover:border-primary-500 transition-all duration-300 hover:shadow-md">
              {/* Hover overlay */}
              <Link href={APP_ROUTES.USED_VEHICLES}>
                <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0 rounded-lg" />
                {/* Image */}
                <div className="relative z-10 p-3 max-h-[220px]">
                  <div className="flex h-33 sm:h-40 lg:h-44 justify-center items-center">
                    {usedCat.isLoading ? (
                      <div className="w-full h-full bg-gray-300 rounded-lg animate-pulse" />
                    ) : (
                      <CardLazyImage
                        src={cat?.imagePath || ""}
                        alt={cat?.name || "Used Category"}
                      />
                    )}
                  </div>
                </div>
                {/* Title */}
                <div className="z-10 px-4 py-2 text-center">
                  {usedCat.isLoading ? (
                    <div className="h-5 w-1/2 mx-auto bg-gray-300 rounded animate-pulse" />
                  ) : (
                    <h3 className="sm:text-lg  text-sm  font-semibold text-gray-800 group-hover:text-primary-600 transition-colors duration-300">
                      {cat?.name}
                    </h3>
                  )}
                </div>
              </Link>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </SectionWrapper>
  );
};

export default CategorySlider;
