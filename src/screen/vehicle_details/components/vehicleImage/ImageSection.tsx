"use client";
import React from "react";
import { CardLazyImage, CustomSwiper } from "@/components/comman";
import { ImageSectionProps } from "./type";
import type { ImageItem } from "@/types"; // 👈 IMPORTANT

const ImageSection: React.FC<ImageSectionProps> = ({
  images,
  type,
  onImageClick,
  sizes,
}) => {
  return (
    <CustomSwiper
      breakpoints={{
        768: { slidesPerView: 4, spaceBetween: 15 },
        450: { slidesPerView: 3, spaceBetween: 10 },
        320: { slidesPerView: 2, spaceBetween: 5 },
      }}
      data={images}
      navigation={true}
      renderSlide={(item: ImageItem, index: number) => (
        <CardLazyImage
          key={`${type}-img-${index}`}
          src={item.imagePath} // ✅ FIXED 
          responsiveSizes={sizes}
          alt={item.altText?.trim() || `${type} image ${index + 1}`}    
          className="w-full max-h-[250px] object-cover rounded-lg cursor-pointer"
          onClick={() => onImageClick(index, type)}
        />
      )}
    />
  );
};

export default ImageSection;


// "use client";
// import React from "react";
// import { CardLazyImage, CustomSwiper } from "@/components/comman";
// import { ImageSectionProps } from "./type";

// const ImageSection: React.FC<ImageSectionProps> = ({ images, alt, type, onImageClick ,sizes }) => {
//   return (
//     <CustomSwiper
//       breakpoints={{
//         768: { slidesPerView: 4, spaceBetween: 15 },
//         450: { slidesPerView: 3, spaceBetween: 10 },
//         320: { slidesPerView: 2, spaceBetween: 5 },
//       }}
//       data={images}
//       navigation={true}
//       renderSlide={(item, index) => (
//         <CardLazyImage
//           key={`${type}-img-${index}`}
//           src={item}
//           responsiveSizes={sizes}
//           alt={alt}
//           className="w-full max-h-[250px] object-cover rounded-lg cursor-pointer"
//           onClick={() => onImageClick(index, type)}
//         />
//       )}
//     />
//   );
// };

// export default ImageSection;
