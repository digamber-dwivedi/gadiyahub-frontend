"use client";

import { useRef } from "react";
import { FaLongArrowAltLeft, FaLongArrowAltRight } from "react-icons/fa";

import { SectionWrapper } from "@/components/comman";
import { APP_ROUTES } from "@/shared/constants";
import { texts } from "@/shared/ui-texts/texts";
import CustomEmblaSwiper from "@/components/comman/swiper/CustomEmblaSwiper";

import Link from "next/link";
import { PiCaretDoubleRightDuotone } from "react-icons/pi";

import { NewVehicleCard } from "@/components/ui";

interface Vehicle {
  slug: string;
  name: string;
  categoryName: string;
  imagePath?: string;
  minPrice?: number;
  emi_StartFrom?: number;
}

type ElectricVehicleSliderProps = {
  data?: Vehicle[];
};

const   ElectricVehicleSlider: React.FC<ElectricVehicleSliderProps> = ({
  data,
}) => {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);

  const { title, subtitle, description, electricPower } =
    texts.home.sections.electricVehicles;

  const models: Vehicle[] = data || [];

  return (
    <SectionWrapper className="bg-gray-100 w-full">
      <div className="mx-auto flex flex-col xl:flex-row xl:gap-10 md:gap-5 gap-2 items-start mt-3 sm:mt-10">
        {/* LEFT CONTENT */}
        <div className="xl:w-1/3">
          <div className="lg:mb-4 mb-2">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm uppercase tracking-widest font-semibold w-fit shadow-sm">
              <span>🔋</span>
              {title}
            </div>

            <h2 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-gray-800 mt-3">
              {subtitle} <span className="text-primary">{electricPower}</span>
            </h2>

            <p className="text-gray-700 mt-2 text-xs sm:text-sm">
              {description}
            </p>
          </div>

          {/* NAVIGATION BUTTONS */}
          <div className="xl:flex gap-4 hidden">
            <button ref={prevRef} className="btn btn-sm btn-primary">
              <FaLongArrowAltLeft />
            </button>

            <button ref={nextRef} className="btn btn-sm btn-primary">
              <FaLongArrowAltRight />
            </button>
          </div>
        </div>

        {/* SLIDER */}
        <div className="xl:w-2/3 w-full relative min-h-[250px]">
          <div className="absolute -top-10 right-0 xl:w-1/2 h-full bg-primary z-0 xl:block hidden" />

          <CustomEmblaSwiper
            data={models}
            prevRef={prevRef}
            nextRef={nextRef}
            renderSlide={(vehicle: Vehicle) => (
              <NewVehicleCard
                slug={vehicle.slug}
                title={vehicle.name}
                category={vehicle.categoryName}
                image={vehicle.imagePath || ""}
                minPrice={vehicle.minPrice}
                emi_StartFrom={
                  vehicle.emi_StartFrom ? Number(vehicle.emi_StartFrom) : 0
                }
                isElectric
              />
            )}
          />
        </div>
      </div>

      {/* VIEW MORE */}
      <Link
        href={`${APP_ROUTES.ELECTRIC_VEHICLES_FILTER}?category=Electric Cars`}
        className="mt-4 inline-flex items-center font-bold text-sm text-primary hover:tracking-wider transition-all duration-300"
      >
        View More
        <PiCaretDoubleRightDuotone className="ml-1 mt-0.5" size={17} />
      </Link>
    </SectionWrapper>
  );
};

export default ElectricVehicleSlider;
