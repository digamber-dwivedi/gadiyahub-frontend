"use client";

import { CustomSwiper } from "@/components/comman";
import { Modal } from "@/components/modal";
import { RxCross2 } from "react-icons/rx";
import AppImage from "@/components/comman/AppImage";

export interface ImageViewerModalProps {
  images: string[];
  viewerIndex: number | null;
  onClose: () => void;
}

export default function ImageViewerModal({
  images,
  viewerIndex,
  onClose,
}: ImageViewerModalProps) {
  return (
    <Modal show={viewerIndex !== null} onHide={onClose}>
      {viewerIndex !== null && (
        <div className="relative bg-white rounded-lg p-2">
          <button
            onClick={onClose}
            className="absolute top-2 right-2 z-10 bg-red-100 text-red-600 p-1 rounded-full"
          >
            <RxCross2 size={18} />
          </button>

          <CustomSwiper
            data={images}
            breakpoints={{ 320: { slidesPerView: 1 } }}
            initialSlide={viewerIndex}
            navigation
            spaceBetween={10}
            renderSlide={(img: string, index) => (
              <div className="flex items-center justify-center h-[75vh] w-full relative">
                <AppImage
                  src={img}
                  className="object-contain "
                  wrapperClassName="h-full w-full"
                  fill
                  alt={`sell-vehicle-image-${index + 1}`}
                />
              </div>
            )}
          />
        </div>
      )}
    </Modal>
  );
}
