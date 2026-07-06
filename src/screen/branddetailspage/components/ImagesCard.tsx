"use client";

import Image from "next/image";
import React from "react";

import { GalleryIcon } from "@/components/icons/Icon";

import type { ImagesCardType } from "../types/brandType";

interface Props {
  car: ImagesCardType;
  onOpenGallery?: () => void;
}

const ImagesCard = ({ car, onOpenGallery = () => {} }: Props) => {
  if (!car) return null;

  return (
    <div className="bg-white rounded-lg sm:rounded-xl drop-shadow-sm w-full max-w-[262px] sm:max-w-[367px]">
      <div
        className="relative overflow-hidden cursor-pointer rounded-t-lg sm:rounded-t-xl"
        onClick={onOpenGallery}
      >
        <Image
          src={car.thumbnail}
          alt={car.name}
          width={367}
          height={210}
          className="hover:scale-105 transition-transform duration-300 w-full h-auto object-cover"
        />

        <div className="absolute right-3.5 bottom-3.5">
          <span className="w-fit bg-[#E8EEF5] rounded p-[3px_12px] text-[10px] flex items-center gap-[6px]">
            <GalleryIcon />
            {car.totalImages}
          </span>
        </div>
      </div>

      <div className="p-[16px_12px] sm:p-3">
        <h3 className="text-base sm:text-lg font-semibold leading-[140%]">
          {car.name}
        </h3>

        <div className="flex items-center justify-between gap-3 my-3">
          {car.categories.map((item) => (
            <div
              key={item.id}
              className="group relative cursor-pointer"
              onClick={onOpenGallery}
            >
              <Image
                src={item.image}
                alt={item.title}
                width={200}
                height={50}
                className="rounded-lg sm:rounded-xl"
              />

              <p className="hidden group-hover:flex absolute inset-0 items-center justify-center bg-black/30 rounded-lg sm:rounded-xl text-white">
                {item.title}
              </p>
            </div>
          ))}
        </div>

        <button
          onClick={onOpenGallery}
          className="w-full rounded-full py-[6px] px-4 text-sm sm:text-base text-primary font-medium border border-[#E1E8ED] mt-5 cursor-pointer"
        >
          {car.name} Images
        </button>
      </div>
    </div>
  );
};

export default ImagesCard;
