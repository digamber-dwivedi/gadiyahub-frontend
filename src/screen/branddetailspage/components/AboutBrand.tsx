import Link from "next/link";
import React from "react";
import { IoIosArrowDroprightCircle } from "react-icons/io";
import { TbHeartHandshake } from "react-icons/tb";

const AboutBrand = () => {
  return (
    <section className="space-y-4 sm:space-y-5">
      {/* heading  */}
      <h2 className="text-xl xl:text-2xl font-semibold leading-[140%] inline-flex items-center gap-3 ps-3">
        <span>
          {" "}
          About <span className="text-primary">Hyundai</span>{" "}
        </span>
        <span className="bg-black h-[3px] w-[32px] sm:w-[50px] xl:w-[70px]"></span>
      </h2>

      {/* brand history section */}
      <div className="flex max-lg:flex-col  gap-5 md:gap-6">
        {/* small brand history desc  */}
        <div className="w-full max-w-[1050px] p-[16px_10px] md:p-[24px_16px] bg-[#091426] text-white">
          {/* heading  */}
          <h3 className="text-white text-lg md:text-xl font-semibold leading-[150%]">
            1981
          </h3>
          <p className="max-sm:text-sm">Progress for humanity.</p>

          <p className="text-xs sm:text-sm leading-[160%] pt-4 font-light w-full max-w-[922px]">
            Hyundai Motor Company is one of the world’s most popular automobile
            brands, known for making reliable, stylish, and affordable vehicles.
            Founded in 1967 in South Korea, Hyundai has grown from a local car
            manufacturer into a global automotive company that sells millions of
            vehicles every year. The company is part of the larger Hyundai Motor
            Group, which also includes Kia and Genesis. Hyundai is recognized
            for combining modern technology, safety, comfort, and value in its
            vehicles, making it a trusted choice for families, professionals,
            and car enthusiasts around the world. Hyundai offers a wide range of
            vehicles, including hatchbacks, sedans, SUVs, electric vehicles, and
            hybrid models. Popular Hyundai cars include the Creta, Venue, Verna,
            Tucson, and the electric Ioniq series. One of the biggest reasons
            behind Hyundai’s success is its commitment to innovation and
            technology. The company invests heavily in research and development
            to create smarter and more eco-friendly vehicles.
          </p>

          {/* Footer */}
          <div className="flex justify-end pt-4 lg:pt-6">
            <Link href="/">
              <button className="text-white text-sm  font-medium leading-[150%] cursor-pointer inline-flex items-center gap-2">
                Read more about it
                <IoIosArrowDroprightCircle className="text-white w-4 h-4" />
              </button>
            </Link>
          </div>
        </div>

        {/* joint venture  */}

        <div className="flex items-center justify-center bg-[#E5EEFF] text-center w-full lg:max-w-[500px] py-10 xl:py-12 px-3 sm:px-4">
          <div>
            {/* icon */}
            <div className="flex justify-center">
              <TbHeartHandshake className="text-[#EB1C24]  text-2xl xl:text-3xl" />
            </div>
            {/* heading  */}
            <h3 className="text-lg md:text-xl font-semibold leading-[150%] pt-3 md:pt-4">
              The Joint Venture
            </h3>
            <p className="text-sm md:text-base text-black/80">
              A strategic vision that combined advanced Korean engineering with
              a deep understanding of global markets, enabling Hyundai Motor
              Company to deliver innovative, reliable, and design-driven
              vehicles that resonate with customers worldwide.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutBrand;
