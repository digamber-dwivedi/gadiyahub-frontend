import React from "react";
import { CustomSwiper } from "@/components/comman";

export default function PreviewSwiper({
  imagePreviews,
}: {
  imagePreviews: string[];
}) {
  return (
    <div className="w-[100%] max-md:max-w-[88vw] mb-3">
      <CustomSwiper
        data={imagePreviews}
        breakpoints={{ 300: { slidesPerView: 1 } }}
        renderSlide={(src: string, idx?: number) => (
          <img
            key={idx}
            src={src}
            alt="preview"
            className="w-[100%] h-56 object-cover rounded"
          />
        )}
      />
    </div>
  );
}
