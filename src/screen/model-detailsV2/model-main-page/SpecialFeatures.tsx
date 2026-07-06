"use client";

import Link from "next/link";
import React from "react";
import { IoIosArrowDroprightCircle } from "react-icons/io";
import type { ModelFeature } from "../data/types";
import { CardLazyImage } from "@/components/comman";
import CustomEmblaSwiper from "@/components/comman/swiper/CustomEmblaSwiper";

type Props = {
  data?: ModelFeature[];
  isLoading?: boolean;
  name?: string;
};

const SpecialFeatures = ({ data, isLoading = false, name }: Props) => {
  const features = data || [];

  if (!isLoading && features.length === 0) return null;
  const viewAllCard = (
    <Link href="/">
      <div className="group w-[250px] sm:w-[300px] h-full bg-white border border-gray-200 rounded-lg shadow hover:shadow-sm transition-all duration-300 overflow-hidden">
        {/* Placeholder image area */}

        <div className="relative w-full max-w-[250px] sm:max-w-[300px] overflow-hidden bg-gray-100 flex items-center justify-center aspect-video ">
          <span className="text-4xl font-bold text-primary">
            +{features.length}
          </span>
        </div>

        {/* Title */}
        <div className="px-3 py-2 h-[55px] flex items-center justify-center">
          <span className="text-sm font-semibold text-center text-primary inline-flex items-center gap-1">
            View All Special Features
            <IoIosArrowDroprightCircle className="w-4 h-4" />
          </span>
        </div>
      </div>
    </Link>
  );
  return (
    <section className="p-[16px_12px] sm:p-4 border border-gray-50 shadow-sm rounded-xl flex flex-col gap-3 md:gap-4">
      <h2 className="text-lg md:text-2xl font-bold leading-[150%]">
        <span className="text-primary">{name || "Vehicle"}</span> Special
        Features
      </h2>

      <div className="flex flex-col items-start gap-3 md:gap-4">
        {/* ✅ Embla Slider */}
        <CustomEmblaSwiper
          data={(isLoading ? [] : features).slice(0, 4)}
          navigation={false}
          extraSlide={viewAllCard}
          renderSlide={(item) => (
            <div className="group w-[250px] sm:w-[300px] bg-white border border-gray-200 rounded-lg shadow hover:shadow-sm transition-all duration-300 overflow-hidden ">
              {/* Image */}
              <div className="relative w-full max-w-[250px] sm:max-w-[300px] overflow-hidden">
                <CardLazyImage
                  src={item.image?.src || ""}
                  responsiveSizes="(max-width: 640px) 100px, (max-width: 1024px) 150px, 150px"
                  alt={item.title}
                  className="w-full h-full object-cover rounded-t-lg group-hover:scale-105 transition-transform duration-300 !bg-[#e0e0e0] border-b"
                />
              </div>

              {/* Title */}
              <div className="px-3 py-2 h-[55px] flex items-center justify-center">
                <h3 className="text-sm font-semibold text-center text-gray-800 line-clamp-2">
                  {item.title}
                </h3>
              </div>
            </div>
          )}
        />

        {/* CTA */}
        <Link href="/">
          <button className="text-primary text-sm font-semibold leading-[150%] cursor-pointer inline-flex items-center gap-2">
            View All Special Features
            <IoIosArrowDroprightCircle className="text-primary w-4 h-4" />
          </button>
        </Link>
      </div>
    </section>
  );
};

export default SpecialFeatures;

// import Image from "next/image";
// import Link from "next/link";
// import React from "react";
// import { IoIosArrowDroprightCircle } from "react-icons/io";
// import type { ModelDetailUIModel } from "../data/types";
// import type { ModelFeature } from "../data/types";

// type Props = {
//   data?: ModelFeature[];
//   isLoading?: boolean;
//   name?: string; // 👈 for heading
// };

// const SpecialFeatures = ({ data, isLoading = false }: Props) => {
//   const features = data || [];

//   if (!isLoading && features.length === 0) return null;

//   return (
//     <section className="p-4 border-[#E5E7EB] border-[2px] rounded-xl flex flex-col gap-3 md:gap-4">
//       <h2 className="text-lg md:text-2xl font-bold leading-[150%]">
//         {" "}
//         <span className="text-primary">{name || "Vehicle"}</span> Special
//         Features
//       </h2>
//       <div className="flex flex-col items-end gap-3 md:gap-4 ">
//         <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 md:gap-6 xl:gap-8">
//           {(isLoading ? [] : features).map((item) => (
//             <div
//               key={item.id}
//               className="relative rounded-full overflow-hidden"
//             >
//               {/* Image */}
//               <Image
//                 src={item.image?.src || "/no-image1.jpg"}
//                 alt={item.title}
//                 width={150}
//                 height={150}
//                 className="w-full h-full object-cover rounded-full transition-transform duration-300 ease-in-out hover:scale-110"
//               />

//               {/* Overlay */}
//               <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
//                 <h3 className="text-white text-sm md:text-lg font-semibold text-center">
//                   {item.title}
//                 </h3>
//               </div>
//             </div>
//           ))}
//         </div>
//         <Link href="/">
//           <button className="text-primary text-sm font-semibold leading-[150%] cursor-pointer inline-flex items-center gap-2">
//             View All{" "}
//             <span>
//               <IoIosArrowDroprightCircle className="text-primary w-4 h-4" />
//             </span>
//           </button>
//         </Link>
//       </div>
//     </section>
//   );
// };

// export default SpecialFeatures;
