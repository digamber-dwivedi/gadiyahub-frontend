"use client";

import { galleryData } from "@/components/mapping/Helper";
import Image from "next/image";
import React, { useState, useEffect, useRef } from "react";

type GalleryItem = {
  id: number;
  src: string;
  alt: string;
};

const VehicleGallery = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [visibleCount, setVisibleCount] = useState(4);
  const [isMobile, setIsMobile] = useState(false);

  const [zoom, setZoom] = useState(1);
  const touchStartX = useRef<number | null>(null);

  // 📱 mobile detect
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // ✅ visibleCount auto set (IMPORTANT FIX)
  useEffect(() => {
    setVisibleCount(isMobile ? 4 : 8);
  }, [isMobile]);

  // 🚫 scroll lock
  useEffect(() => {
    document.body.style.overflow = selectedIndex !== null ? "hidden" : "auto";
  }, [selectedIndex]);

  // ⌨️ keyboard
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;

      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") nextImage();
      if (e.key === "ArrowLeft") prevImage();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [selectedIndex]);

  // ✅ fixed counts
  const initialCount = isMobile ? 4 : 8;
  const isExpanded = visibleCount >= galleryData.length;

  const nextImage = () => {
    setZoom(1);
    setSelectedIndex((prev) =>
      prev !== null ? (prev + 1) % galleryData.length : 0,
    );
  };

  const prevImage = () => {
    setZoom(1);
    setSelectedIndex((prev) =>
      prev !== null ? (prev - 1 + galleryData.length) % galleryData.length : 0,
    );
  };

  // 🔍 scroll zoom
  const handleWheel = (e: React.WheelEvent) => {
    e.stopPropagation();
    setZoom((prev) => Math.min(Math.max(prev + e.deltaY * -0.001, 1), 3));
  };

  // 📱 swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartX.current) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;

    if (diff > 50) nextImage();
    if (diff < -50) prevImage();
  };

  return (
    <>
      {/* SECTION */}
      <section
        id="gallery"
        className="w-full max-w-[1280px] mx-auto px-4 xl:px-0"
      >
        <div className="p-[20px] bg-white rounded-xl drop-shadow-[0_4px_8px_rgba(0,0,0,0.2)] flex flex-col gap-6 xl:gap-8">
          <h3 className="text-xl md:text-2xl xl:text-[32px] font-semibold">
            Gallery
          </h3>

          {/* GRID */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 xl:gap-6">
            {galleryData.slice(0, visibleCount).map((item, index) => (
              <div
                key={item.id}
                onClick={() => setSelectedIndex(index)}
                className="cursor-pointer overflow-hidden rounded-lg"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={300}
                  height={250}
                  className="w-full h-full object-cover hover:scale-105 transition"
                />
              </div>
            ))}
          </div>

          {/* ✅ LOAD MORE BUTTON FIX */}
          {galleryData.length > initialCount && (
            <div className="flex justify-center">
              {!isExpanded ? (
                <button
                  onClick={() => setVisibleCount(galleryData.length)}
                  className="px-6 py-2 bg-primary text-white rounded-lg"
                >
                  View All
                </button>
              ) : (
                <button
                  onClick={() => setVisibleCount(initialCount)}
                  className="px-6 py-2 bg-primary text-white rounded-lg"
                >
                  View Less
                </button>
              )}
            </div>
          )}
        </div>
      </section>

      {/* MODAL */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 bg-black/95 z-[9999] flex flex-col justify-center items-center"
          onWheel={handleWheel}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* CLOSE */}
          <button
            onClick={() => setSelectedIndex(null)}
            className="absolute top-5 right-6 text-white text-2xl cursor-pointer"
          >
            ✕
          </button>

          {/* ARROWS */}
          <button
            onClick={prevImage}
            className="absolute left-4 text-white text-5xl"
          >
            ‹
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 text-white text-5xl"
          >
            ›
          </button>

          {/* IMAGE */}
          <div className="transition duration-300">
            <Image
              src={galleryData[selectedIndex].src}
              alt=""
              width={1200}
              height={800}
              style={{ transform: `scale(${zoom})` }}
              className="object-contain max-h-[80vh]"
            />
          </div>

          {/* THUMBNAILS */}
          <div className="flex gap-2 mt-6 overflow-x-auto px-4">
            {galleryData.map((item, i) => (
              <Image
                key={item.id}
                src={item.src}
                alt=""
                width={80}
                height={60}
                onClick={() => setSelectedIndex(i)}
                className={`cursor-pointer rounded ${
                  i === selectedIndex ? "ring-2 ring-white" : ""
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default VehicleGallery;
