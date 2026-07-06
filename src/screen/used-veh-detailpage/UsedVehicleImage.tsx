import { GalleryIcon } from "@/components/icons/Icon";
import { usedVehicleImages } from "@/components/mapping/Helper";
import Image from "next/image";
import React from "react";
import { FaLongArrowAltLeft, FaLongArrowAltRight } from "react-icons/fa";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";

// ✅ Type yahin define kar diya
type UsedVehicleImageType = {
  id: number;
  src: any;
  alt: string;
  totalImages: number;
  currentIndex: number;
};

const UsedVehicleImage = () => {
  return (
    <>
      <section className="relative w-full max-w-[768px] border border-[#E8EEF5] rounded-xl p-[16px_12px] md:p-[20px_14px] lg:p-[24px_16px] xl:pt-10 mb-10 mx-auto">
        {/* NAVIGATION BUTTONS */}
        <div className="absolute top-[50%] right-0 w-full flex justify-between items-center px-3 md:px-4  ">
          <button className="bg-primary rounded-full flex items-center justify-center w-6 h-6 lg:w-[30px] lg:h-[30px] cursor-pointer">
            <IoIosArrowBack className="w-4 h-4 lg:h-5 lg:w-5 text-white" />
          </button>

          <button className="bg-primary rounded-full flex items-center justify-center w-6 h-6 lg:w-[30px] lg:h-[30px] cursor-pointer">
            <IoIosArrowForward className="w-4 h-4 lg:h-5 lg:w-5 text-white" />
          </button>
        </div>

        {usedVehicleImages.map((item: UsedVehicleImageType) => (
          <div key={item.id}>
            <div className="flex justify-center">
              <Image src={item.src} alt={item.alt} width={500} height={235} />
            </div>

            {/* image details */}
            <div className="w-full flex justify-end ">
              <span className="w-fit bg-[#E8EEF5] rounded p-[3px_12px] sm:p-[6px_16px] text-[10px] sm:text-xs flex items-center gap-[6px]">
                <span>
                  <GalleryIcon />
                </span>
                {item.currentIndex}/{item.totalImages}
              </span>
            </div>
          </div>
        ))}
      </section>
    </>
  );
};

export default UsedVehicleImage;
