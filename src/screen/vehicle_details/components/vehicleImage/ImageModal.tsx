"use client";
import React from "react";
import { Dialog } from "@headlessui/react";
import { CardLazyImage, CustomSwiper, LazyImage } from "@/components/comman";
import { ImageModelProps } from "./type";

const ImageModal: React.FC<ImageModelProps> = ({
  isOpen,
  onClose,
  images,
  activeIndex,
}) => {
  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      className="fixed z-50 inset-0 overflow-y-auto"
    >
      <div className="flex items-center justify-center min-h-screen bg-[#000000a3] relative bg-opacity-70 px-4">
        <Dialog.Panel className="w-full max-w-3xl relative">
          <CustomSwiper
            initialSlide={activeIndex}
            data={images}
            breakpoints={{ 320: { slidesPerView: 1 } }}
            renderSlide={(item, index) => (
              <CardLazyImage
                key={`modal-img-${index}`}
                responsiveSizes="(max-width: 640px) 350px, (max-width: 1024px) 600px, 600px"
                src={item}
                alt="Vehicle Zoom View"
                className="w-full object-contain rounded-lg"
              />
            )}
            navigation={true}
          />
          <button
            onClick={onClose}
            className="absolute z-10 cursor-pointer top-2 right-4 text-white text-3xl font-bold"
          >
            &times;
          </button>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
};
export default ImageModal;
