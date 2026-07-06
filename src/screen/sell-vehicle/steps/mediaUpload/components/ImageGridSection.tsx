"use client";

import { FaSearchPlus } from "react-icons/fa";
import { TbSortAscendingShapes } from "react-icons/tb";
import { FiCheckCircle } from "react-icons/fi";
import PageHeading from "@/screen/sell-vehicle/components/ui/PageHeading";
import AppImage from "@/components/comman/AppImage";
import { LuFolderSync } from "react-icons/lu";
import { RiAddLargeLine } from "react-icons/ri";
import { TiCamera } from "react-icons/ti";
const MAX_IMAGES = 15;

export interface ImageGridSectionProps {
  images: string[];
  imageOrders: number[];
  sortMode: boolean;
  nextIndex: number;
  onAdd: () => void;
  onImageClick: (index: number) => void;
  onRemove: (index: number) => void;
  onReplace: (index: number) => void;
  onToggleSort: () => void;
}

export default function ImageGridSection({
  images,
  imageOrders,
  sortMode,
  nextIndex,
  onAdd,
  onImageClick,
  onRemove,
  onReplace,
  onToggleSort,
}: ImageGridSectionProps) {
  return (
    <div className="space-y-3">
      <div className="flex max-sm:flex-wrap items-center justify-between">
        <div>
          <PageHeading title={"Upload photos of your vehicle"} />
          {!sortMode ? (
            <p className="sm:text-[15px] text-sm font-medium text-[#6C6354]">
              You can upload up to 15 images
            </p>
          ) : (
            <p className="sm:text-[15px] text-sm font-medium text-red-600">
              Click images to set order (1,2,3…) and click again to remove.
            </p>
          )}
        </div>

        {images.length > 1 && (
          <div className="max-sm:flex max-sm:justify-end max-sm:w-full max-sm:my-1.5">
            <button
              onClick={onToggleSort}
              className={`btn max-sm:btn-sm   ${sortMode ? "btn-success" : "btn-primary"}`}
            >
              {sortMode ? (
                <FiCheckCircle size={16} />
              ) : (
                <TbSortAscendingShapes size={18} />
              )}
              {sortMode ? "Done" : "Set Order"}
            </button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 sm:gap-3 sm:my-3">
        {Array.from({ length: MAX_IMAGES }).map((_, index) => {
          const img = images[index];
          const isNext = index === nextIndex;

          return (
            <div
              key={index}
              onClick={() => !img && onAdd()}
              className={`group border-2 rounded-lg aspect-4/3 flex items-center justify-center relative cursor-pointer overflow-hidden
                ${
                  img
                    ? "border-primary"
                    : isNext
                      ? "border-primary border-dashed"
                      : "border-gray-300 border-dashed"
                }`}
            >
              {img ? (
                <div
                  className="w-full h-full relative"
                  onClick={() => onImageClick(index)}
                >
                  {imageOrders[index] > 0 && (
                    <span className="absolute top-1 left-1 bg-black/80 text-white text-[11px] px-2 py-0.5 rounded z-10">
                      {imageOrders[index]}
                    </span>
                  )}

                  <AppImage
                    alt={`sell-vehicle-image-${index + 1}`}
                    src={img}
                    fill
                    className="object-cover"
                    wrapperClassName="h-full w-full"
                  />

                  {!sortMode && (
                    <>
                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center cursor-zoom-in">
                        <FaSearchPlus className="text-white text-xl" />
                      </div>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemove(index);
                        }}
                        className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded shadow z-10 cursor-pointer"
                      >
                        <RiAddLargeLine size={13} className="rotate-45" />
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onReplace(index);
                        }}
                        className="absolute bottom-1 right-1 bg-black text-white p-1 rounded shadow z-10 cursor-pointer"
                      >
                        <LuFolderSync size={15} />
                      </button>
                    </>
                  )}
                </div>
              ) : (
                <div
                  onClick={onAdd}
                  className={`text-center flex flex-col items-center ${
                    isNext ? "text-black" : "text-gray-500"
                  }`}
                >
                  <TiCamera className="text-primary text-3xl" />
                  <div className="text-[14px] font-medium text-primary">
                    Add Photo
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
