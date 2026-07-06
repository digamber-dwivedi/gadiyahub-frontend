"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { IoIosArrowDroprightCircle } from "react-icons/io";

import FeatureMainSlide from "./FeatureMainSlide";
import FeatureSideCard from "./FeatureSideCard";
import type { VehicleFeature } from "../types/Modelimagestypes";

interface FeaturesImagesProps {
  title: string;
  features: Array<{ imagePath: string; key: string; alt: string }>;
}

export default function FeaturesImages({ title, features }: FeaturesImagesProps) {
  // ─── ALL hooks must come before any early return (React Rules of Hooks) ───
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  // Derive VehicleFeature[] from API shape — not a hook, just a computation
  const vehicleFeatures: VehicleFeature[] = features.map((f, i) => ({
    id: i + 1,
    title: f.key,
    description: f.alt,
    image: f.imagePath,
  }));

  // Auto-play — guard inside the effect, never after a conditional return
  useEffect(() => {
    if (!vehicleFeatures.length) return;
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) =>
        prev === vehicleFeatures.length - 1 ? 0 : prev + 1,
      );
    }, 4000);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPaused, vehicleFeatures.length]);

  // Scroll active side-card into view
  useEffect(() => {
    if (!vehicleFeatures.length) return;

    const container = scrollContainerRef.current;
    const activeCard = cardRefs.current[activeIndex];
    if (!container || !activeCard) return;

    const gap = 12;

    if (window.innerWidth >= 768) {
      container.scrollTo({
        top: activeIndex * (activeCard.offsetHeight + gap),
        behavior: "smooth",
      });
    } else {
      container.scrollTo({
        left: activeIndex * (activeCard.offsetWidth + gap),
        behavior: "smooth",
      });
    }
  }, [activeIndex, vehicleFeatures.length]);

  // ─── Safe to early-return AFTER all hooks ───
  if (!vehicleFeatures.length) return null;

  const activeFeature = vehicleFeatures[activeIndex];

  return (
    <section className="w-full p-1 sm:p-4">
      <h2 className="mb-6 text-2xl font-bold">{title}</h2>

      <div className="grid gap-5 lg:grid-cols-[2fr_1fr]">
        {/* LEFT — main animated slide */}
        <div
          className="relative overflow-hidden rounded-xl"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onTouchStart={() => setIsPaused(true)}
        >
          <div key={activeFeature.id} className="animate-in fade-in duration-500">
            <div className="h-[280px] md:h-[450px] lg:h-[620px]">
              <FeatureMainSlide feature={activeFeature} />
            </div>
          </div>

          {/* Dot indicators */}
          <div className="absolute bottom-6 left-8 z-20 flex gap-2">
            {vehicleFeatures.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setActiveIndex(index);
                  setIsPaused(true);
                }}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeIndex === index ? "w-8 bg-white" : "w-2 bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>

        {/* RIGHT — scrollable thumbnail list */}
        <div className="overflow-hidden md:h-[620px] max-md:hidden">
          <div
            ref={scrollContainerRef}
            className="flex flex-row gap-3 overflow-x-auto overscroll-contain no-scrollbar md:h-full md:flex-col md:overflow-y-auto"
          >
            {vehicleFeatures.map((feature, index) => (
              <div
                key={feature.id}
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onTouchStart={() => setIsPaused(true)}
                onClick={() => {
                  setActiveIndex(index);
                  setIsPaused(true);
                }}
                className="flex-shrink-0 cursor-pointer rounded-xl transition-all duration-300"
              >
                <FeatureSideCard
                  feature={feature}
                  active={activeIndex === index}
                  onClick={() => {
                    setActiveIndex(index);
                    setIsPaused(true);
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <Link href="#" className="mt-6 flex justify-end">
        <button className="text-primary inline-flex items-center gap-2 text-sm font-semibold">
          View All ({features.length}) Features Images
          <IoIosArrowDroprightCircle className="h-4 w-4" />
        </button>
      </Link>
    </section>
  );
}
