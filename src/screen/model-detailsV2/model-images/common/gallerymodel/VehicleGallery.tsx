"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowLeft } from "lucide-react";

import GalleryThumb from "./GalleryThumb";
import { brezzaGallery } from "../../data/modelimagesdata";
import { GalleryIcon } from "@/components/icons/Icon";

interface VehicleGalleryProps {
  onClose: () => void;
}
export default function VehicleGallery({ onClose }: VehicleGalleryProps) {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const thumbsRef = useRef<HTMLDivElement>(null);

  const [activeTab, setActiveTab] = useState("exterior");

  const [activeIndex, setActiveIndex] = useState(0);

  const images = brezzaGallery[activeTab as keyof typeof brezzaGallery];

  const handlePrev = () => {
    setActiveIndex((prev) => {
      const newIndex = prev === 0 ? images.length - 1 : prev - 1;

      thumbsRef.current?.children[newIndex]?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });

      return newIndex;
    });
  };

  const handleNext = () => {
    setActiveIndex((prev) => {
      const newIndex = prev === images.length - 1 ? 0 : prev + 1;

      thumbsRef.current?.children[newIndex]?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });

      return newIndex;
    });
  };

  return (
    <section className="bg-[#05070b] text-white sm:min-h-screen">
      {/* Header */}

      <div className="border-b border-zinc-800">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between  sm:h-14">
          {/* Left Section */}
          <div className="flex items-center justify-between gap-3 w-full sm:w-auto max-sm:py-3 sm:pb-0 border-b border-zinc-800 sm:border-b-0 px-4 lg:px-8">
            <button onClick={onClose}>
              <ArrowLeft size={18} />
            </button>

            <h2 className="text-sm lg:text-base font-medium">
              Maruti Suzuki Brezza
            </h2>
          </div>

          {/* Tabs */}
          <div className="flex items-center  gap-6 lg:gap-8 font-medium text-sm lg:text-base overflow-x-auto no-scrollbar pt-3 sm:pt-0 px-4 lg:px-8">
            {["exterior", "interior", "colours", "360 view"].map((tab) => {
              const tabValue = tab === "360 view" ? "view360" : tab;

              return (
                <button
                  key={tab}
                  onClick={() => {
                    setActiveTab(tabValue);
                    setActiveIndex(0);
                  }}
                  className={`capitalize whitespace-nowrap pb-1  transition-all ${
                    activeTab === tabValue
                      ? "text-white border-b border-white"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Desktop */}

      <div className="hidden lg:flex h-[calc(100vh-56px)]">
        {/* Main Section */}

        <div className="relative flex-1">
          {/* Navigation */}

          <button
            onClick={handlePrev}
            className="
            absolute
            left-8
            top-1/2
            -translate-y-1/2
            z-20
            h-10
            w-10
            rounded
            bg-zinc-900/80
            border
            border-zinc-700
            flex
            items-center
            justify-center
          "
          >
            <ChevronLeft size={18} />
          </button>

          <button
            onClick={handleNext}
            className="
            absolute
            right-8
            top-1/2
            -translate-y-1/2
            z-20
            h-10
            w-10
            rounded
            bg-zinc-900/80
            border
            border-zinc-700
            flex
            items-center
            justify-center
          "
          >
            <ChevronRight size={18} />
          </button>

          {/* Main Image */}

          <div className="h-full flex items-center justify-center px-16">
            <div className="relative w-full max-w-[850px] aspect-[16/10]">
              <Image
                fill
                priority
                src={images[activeIndex]?.image}
                alt={images[activeIndex]?.title}
                className="object-contain"
              />
            </div>
          </div>

          {/* Counter */}

          <div className="absolute left-6 bottom-6">
            <div className="bg-[#0f1218] border border-zinc-800 rounded-lg px-4 py-3">
              <p className="text-[11px] text-orange-500">
                {activeIndex + 1}/{images.length}
              </p>

              <p className="text-xs mt-1">{images[activeIndex]?.title}</p>
            </div>
          </div>

          {/* Bottom Thumbnails */}

          <div className="absolute right-6 bottom-6">
            <div className="flex gap-2 bg-black/40 rounded-lg p-2">
              {images.map((item, index) => (
                <GalleryThumb
                  key={item.id}
                  item={item}
                  active={activeIndex === index}
                  onClick={() => setActiveIndex(index)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile */}

      <div className="min-h-[calc(100vh-56px)] border-l border-zinc-800 p-3 sm:p-4  pt-6 sm:pt-0 lg:hidden">
        <div className="relative overflow-hidden rounded-md">
          <Image
            src={images[activeIndex]?.image}
            alt=""
            width={360}
            height={270}
            className="object-cover w-full h-full"
          />

          <div className="absolute right-3.5 bottom-3.5">
            <span className="w-fit bg-[#E8EEF5] rounded p-[3px_12px]  text-[10px]  flex items-center gap-[6px] text-black">
              <span>
                <GalleryIcon />
              </span>
              {activeIndex + 1}/{images.length}
            </span>
          </div>
        </div>

        <h3 className="text-base sm:text-lg font-semibold mt-4">
          {images[activeIndex]?.title}
        </h3>

        <div className="relative mt-4">
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 h-6 w-6 sm:h-8 sm:w-8 rounded bg-zinc-900/80 border border-zinc-700 flex items-center justify-center"
          >
            <ChevronLeft size={16} />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 h-6 w-6 sm:h-8 sm:w-8 rounded bg-zinc-900/80 border border-zinc-700 flex items-center justify-center"
          >
            <ChevronRight size={16} />
          </button>

          <div
            ref={thumbsRef}
            className="flex gap-2 overflow-x-auto no-scrollbar scroll-smooth px-3 py-3 border border-zinc-800 rounded-lg"
          >
            {images.map((item, index) => (
              <div key={item.id} className="shrink-0">
                <GalleryThumb
                  item={item}
                  active={index === activeIndex}
                  onClick={() => setActiveIndex(index)}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
