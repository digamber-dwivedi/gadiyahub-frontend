"use client";

import { SectionWrapper } from "@/components/comman";
import { imagesProps } from "../type";
import Image from "next/image";
import FancyNumberSkeleton from "../Skeleton/FancyNumberSkeleton";

const FancyNumber: React.FC<imagesProps> = ({ images, isLoading }) => {
  return (
    <SectionWrapper
      className="w-full rounded-2xl relative bg-cover bg-center my-10"
      style={{
        backgroundImage:
          !isLoading && images[1]?.url ? `url(${images[1].url})` : "none",
      }}
    >
      <div className="relative z-10">
        {isLoading ? (
          <FancyNumberSkeleton />
        ) : (
          <div className="mx-auto grid md:grid-cols-2 gap-10 sm:px-6 items-center">
            {/* Left Side Image */}
            <div className="flex justify-center">
              {images[0]?.url ? (
                <Image
                  src={images[0].url}
                  alt="Fancy Number Car"
                  width={400}
                  height={300}
                  className="w-full"
                />
              ) : (
                <div className="w-full h-64 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
                  No Image
                </div>
              )}
            </div>

            {/* Right Side Content */}
            <div className="space-y-2 sm:space-y-6">
              <h2 className="text-lg sm:text-2xl md:text-3xl font-bold">
                <span className="text-primary">Fancy Number</span> – VIP Vehicle
                Registration
              </h2>
              <p className="text-base-content/70 text-sm sm:text-base leading-relaxed">
                Special registration numbers that represent{" "}
                <span className="font-semibold text-base-content">
                  style, prestige, and identity.
                </span>
              </p>

              {/* What is Fancy Number */}
              <div className="bg-base-200/70 rounded-xl sm:shadow-md sm:p-5 hover:shadow-lg transition">
                <h3 className=" text-base sm:text-lg font-semibold text-primary">
                  What is a Fancy Number?
                </h3>
                <p className="text-xs sm:text-sm text-base-content/80 mt-2 leading-relaxed">
                  A Fancy Number (VIP registration number) is a special vehicle
                  number that looks attractive and is easy to remember. People
                  use it for{" "}
                  <span className="font-medium">
                    prestige, luck, or personal identity.
                  </span>
                </p>

                {/* Examples */}
                <div className="mt-4">
                  <h4 className="text-sm sm:text-base font-semibold text-base-content">
                    Examples:
                  </h4>
                  <ul className="list-disc list-inside mt-2 space-y-1 text-xs sm:text-sm text-base-content/80">
                    <li>
                      <span className="font-medium">Single digit:</span> 0001,
                      0007, 0009
                    </li>
                    <li>
                      <span className="font-medium">Repeated digits:</span>{" "}
                      1111, 7777
                    </li>
                    <li>
                      <span className="font-medium">Pattern numbers:</span>{" "}
                      1234, 1000, 5050
                    </li>
                    <li>
                      <span className="font-medium">Lucky numbers:</span> 0786,
                      9999
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </SectionWrapper>
  );
};

export default FancyNumber;
