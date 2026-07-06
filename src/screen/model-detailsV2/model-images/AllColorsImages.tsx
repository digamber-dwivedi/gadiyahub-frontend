"use client";

import type { ColourSwatchItem } from "@/v2/domains/newVehicle/types/colours.types";
import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion, Variants } from "framer-motion";
import TrendingVehicles from "../model-price-page/TrendingVehicles";

type Props = {
  modelName?: string;
  colors?: ColourSwatchItem[];
};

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

export default function AllColorsImages({
  modelName = "",
  colors = [],
}: Props) {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);

  if (!colors.length) return null;

  const safeIndex = Math.min(active, colors.length - 1);
  const activeColor = colors[safeIndex];

  const isGradient = (hex: string) => hex.includes("gradient");

  return (
    <div className="w-full flex max-lg:flex-col gap-10 lg:gap-6 relative">
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-sm p-4 md:p-6 xl:p-10">
        <h2 className="sm:text-2xl text-lg font-semibold mb-3">
          <span className="text-primary">{modelName}</span> Colors
        </h2>

        {/* IMAGE + VERTICAL COLORS */}
        <div className="relative flex items-center justify-center gap-4 overflow-hidden">
          {/* COLORS LEFT SIDE */}
          <div className="flex flex-col justify-center items-center gap-2 sm:gap-3 py-[6px]">
            {colors.map((c, i) => {
              const gradient = isGradient(c.hex);

              return (
                <button
                  key={`${c.name}-${i}`}
                  type="button"
                  onClick={() => {
                    setDirection(i > active ? 1 : -1);
                    setActive(i);
                  }}
                  className={`w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 flex items-center justify-center transition ${
                    safeIndex === i
                      ? "border-gray-800 scale-110"
                      : "border-gray-300"
                  }`}
                  style={
                    gradient
                      ? { backgroundImage: c.hex }
                      : { backgroundColor: c.hex }
                  }
                >
                  {safeIndex === i && (
                    <span className="w-2 h-2 bg-white rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          {/* IMAGE */}
          <div className="w-fit relative min-h-[250px] flex items-center justify-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={active}
                custom={direction}
                variants={imageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  duration: 0.6,
                  ease: "easeInOut",
                }}
              >
                <Image
                  src={activeColor.image}
                  alt={activeColor.alt}
                  width={600}
                  height={400}
                  className="object-contain w-full h-auto"
                  priority
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* TITLE */}
        <div className="text-center flex flex-col items-center gap-3 md:gap-4 mt-6">
          <h2 className="text-base md:text-lg font-medium text-gray-700">
            {activeColor.name} Color
          </h2>

          <Image
            src="/assets/images/line_img.png"
            alt=""
            width={300}
            height={11}
          />
        </div>

        {/* FOOTER */}
        <p className="text-center text-[#808080] text-sm sm:text-base mt-4">
          {colors.length} available colour shades
        </p>
      </div>
    </div>
  );
}
