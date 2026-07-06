"use client";
import React from "react";
import CarCard from "./CarCard";
import { CarCardProps } from "@/types";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import SponsoredCarCard from "./SponsoredCarCard";
interface CarListProps {
  cars: CarCardProps[];
}
const SponsoredSlider = () => {
  const sponsoredCars: CarCardProps[] = new Array(18).fill({
    image: "/new-car.png",
    title: "Honda City",
    price: 8.5,
    year: "2021",
    kms: "10,000 Kms",
    fuel: "Petrol",
    transmission: "Manual",
    owner: "1st Owner",
  });

  return (
    <section className="bg-gradient-to-b from-primary/60 from-primry/20 to-primary/40 text-white rounded-xl p-2 sm:p-4">
      <div className="mb-6">
        <h2 className="text-xl font-extrabold tracking-wide text-white relative inline-block">
          <span className="relative z-10">Selected Vehicles</span>
          <span className="absolute -bottom-1 left-0 w-full h-1 bg-white/30 z-0 rounded"></span>
        </h2>
      </div>

      <Swiper
        spaceBetween={16}
        slidesPerView={3.5}
        breakpoints={{
          320: {
            slidesPerView: 1.3,
          },
          768: {
            slidesPerView: 2.5,
          },
          1024: {
            slidesPerView: 3.5,
          },
        }}
      >
        {sponsoredCars.map((car, idx) => (
          <SwiperSlide key={idx}>
            <SponsoredCarCard {...car} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
};

const CarList: React.FC<CarListProps> = ({ cars }) => {
  const chunkSize = 6;

  return (
    <div className="flex flex-col gap-4 p-2 sm:p-4 space-y-6">
      {Array.from({ length: Math.ceil(cars.length / chunkSize) }).map(
        (_, chunkIndex) => {
          const start = chunkIndex * chunkSize;
          const end = start + chunkSize;
          const chunk = cars.slice(start, end);

          return (
            <React.Fragment key={chunkIndex}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
                {chunk.map((car, idx) => (
                  <CarCard key={start + idx} {...car} />
                ))}
              </div>
              {/* <SponsoredSlider /> */}
            </React.Fragment>
          );
        }
      )}
    </div>
  );
};

export default CarList;
