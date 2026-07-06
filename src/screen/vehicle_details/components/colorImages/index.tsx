import React, { useEffect, useState } from "react";
import { CardLazyImage, SectionWrapper } from "@/components/comman";
import { ColorOption, ColorSelectorProps } from "@/types";
import { SkeletonCircle, SkeletonImage, SkeletonText } from "./Skeletons";
import { getInitialColor } from "./utils";
import { AnimatePresence, motion, Variants } from "framer-motion";
import { IoIosArrowDroprightCircle } from "react-icons/io";
import Link from "next/link";

interface Props extends ColorSelectorProps {
  isLoading?: boolean;
}

const VISIBLE_DOTS = 2;

const imageVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 160 : -160,
    y: -80,
    opacity: 0,
    scale: 0.2,
  }),
  center: {
    x: 0,
    y: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -160 : 160,
    y: -80,
    opacity: 0,
    scale: 0.2,
  }),
};

const ColorImages: React.FC<Props> = ({
  vehicleName,
  colors,
  isLoading = false,
}) => {
  const [selectedColor, setSelectedColor] = useState<ColorOption | null>(null);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [slideDirection, setSlideDirection] = useState<number>(1);

  useEffect(() => {
    if (!colors || colors.length === 0) return;

    if (!selectedColor) {
      const initialColor: ColorOption | null = getInitialColor(colors);

      if (initialColor) {
        setSelectedColor(initialColor);

        const idx = colors.findIndex(
          (c) =>
            c.color === initialColor.color &&
            c.imagePath === initialColor.imagePath,
        );

        if (idx >= 0) setSelectedIndex(idx);
      } else {
        setSelectedColor(colors[0]);
        setSelectedIndex(0);
      }
    }
  }, [colors, selectedColor]);

  const hasMore = colors && colors.length > VISIBLE_DOTS;

  const handleColorSelect = (color: ColorOption, index: number) => {
    if (index === selectedIndex) return;

    const direction = index > selectedIndex ? 1 : -1;
    setSlideDirection(direction);
    setSelectedColor(color);
    setSelectedIndex(index);
  };

  const renderColorDot = (color: ColorOption, index: number) => {
    const isActive = selectedColor?.color === color.color;

    return (
      <button
        key={index}
        type="button"
        onClick={() => handleColorSelect(color, index)}
        className="flex items-center justify-center focus:outline-none flex-shrink-0"
        title={color.color}
      >
        <div
          className={`sm:w-8 sm:h-8 h-7 w-7 rounded-full border flex items-center justify-center transition-all duration-200 cursor-pointer
            ${
              isActive
                ? "border-gray-300 border-2"
                : "border-gray-300 hover:shadow"
            }`}
          style={{ background: color.colorCode }}
        >
          {isActive && (
            <span className="text-white text-xs bg-black/40 w-5 h-5 rounded-full flex items-center justify-center">
              ✓
            </span>
          )}
        </div>
      </button>
    );
  };

  return (
    <SectionWrapper className="bg-white sm:!p-5 mb-0 sm:mt-8 mt-5 rounded-xl shadow-sm border border-gray-200">
      <h2 className="sm:text-2xl text-lg font-semibold mb-3">
        <span className="text-primary">{vehicleName}</span> Colors
      </h2>

      {isLoading ? (
        <>
          <div className="flex items-center sm:gap-5 gap-3 mb-4 pb-2 border-b border-gray-300">
            {Array.from({ length: 6 }).map((_, i) => (
              <SkeletonCircle key={i} />
            ))}
          </div>
          <SkeletonImage />
          <SkeletonText />
        </>
      ) : !colors || colors.length === 0 ? (
        <p className="text-gray-500 text-sm text-center">
          No color images available.
        </p>
      ) : (
        <>
          {/* ---------------------- Color Dots Row ---------------------- */}
          <div className="flex items-center justify-between gap-3 mb-4 pb-2 border-b border-gray-200">
            <div className="flex items-center gap-3">
              {colors
                .slice(0, VISIBLE_DOTS)
                .map((color, index) => renderColorDot(color, index))}

              {/* Remaining dots preview only */}
              {hasMore && (
                <Link
                  href="/"
                  className="flex items-center w-fit max-w-full p-[8px_12px] bg-gray-100 rounded-full drop-shadow-sm overflow-hidden cursor-pointer"
                >
                  <div className="flex items-center min-w-0">
                    {colors.slice(VISIBLE_DOTS).map((color, index) => (
                      <div
                        key={index}
                        className="
                          w-5 h-5
                          sm:w-6 sm:h-6
                          rounded-full border-2 border-white flex-shrink-0
                          -ml-1.5 sm:-ml-2 first:ml-0
                        "
                        style={{ background: color.colorCode }}
                        title={color.color}
                      />
                    ))}
                  </div>

                  <span
                    className="
                      flex-shrink-0
                      w-5 h-5
                      sm:w-6 sm:h-6
                      flex items-center justify-center
                      ml-2 sm:ml-3
                    "
                    title={`${colors.length - VISIBLE_DOTS} more colors`}
                  >
                    <span className="text-black text-xs sm:text-sm font-medium leading-none">
                      +{colors.length - VISIBLE_DOTS}
                    </span>
                  </span>
                </Link>
              )}
            </div>
          </div>

          {/* ---------------------- Vehicle Image Animation ---------------------- */}
          <div className="flex justify-center">
            <div className="w-full relative">
              <AnimatePresence mode="wait" custom={slideDirection}>
                {selectedColor && (
                  <motion.div
                    key={selectedColor.imagePath || selectedColor.color}
                    custom={slideDirection}
                    variants={imageVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.55, ease: "easeOut" }}
                    className="w-full relative max-sm:h-60"
                  >
                    <CardLazyImage
                      src={selectedColor.imagePath || ""}
                      alt={`${vehicleName} ${selectedColor.color} color`}
                      responsiveSizes="(max-width: 640px) 350px, (max-width: 1024px) 600px, 750px"
                      isCardImage
                      isLcp={true}
                      aspectRatio="aspect-[2/1]"
                      className="relative z-10"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* ---------------------- Color Name ---------------------- */}
          <p className="text-start mt-3 text-gray-700 sm:text-sm text-xs font-medium">
            {selectedColor?.color} Color
          </p>

          {/* ---------------------- View All Colors Link ---------------------- */}
          {hasMore && (
            <Link
              href="/all-colors" // Apna route yahan add kar dena
              className="w-full flex justify-end"
            >
              <span className="ml-1 text-primary text-sm font-semibold leading-[150%] transition-opacity inline-flex items-center gap-1">
                View all {colors.length - VISIBLE_DOTS} remaining colors
                <IoIosArrowDroprightCircle className="text-primary w-4 h-4" />
              </span>
            </Link>
          )}
        </>
      )}
    </SectionWrapper>
  );
};

export default ColorImages;
