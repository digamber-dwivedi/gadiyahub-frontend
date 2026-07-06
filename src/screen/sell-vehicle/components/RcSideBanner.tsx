"use client";

import AppImage from "@/components/comman/AppImage";
import React from "react";
export default function RcSideBanner() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-8">
      <AppImage
        src="/assets/ic_sell/rc_side_image.png" // 👈 apni image path
        alt="rc_side_image"
        fill
        className="object-contain h-full"
        wrapperClassName="w-full h-full "
        skeletonClassName="rounded-xl"
      />

      {/* TEXT */}
      <p className="text-start text-[#6C6354] text-[15px] mt-6 max-w-xl leading-relaxed font-normal">
        Sell your vehicle instantly on the GadigaHub app and website and get the
        best price.
      </p>
    </div>
  );
}
