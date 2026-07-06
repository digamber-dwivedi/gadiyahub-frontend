"use client";
import { MdDelete } from "react-icons/md";

export type ImageGridProps = {
  images: File[];
  onDelete: (index: number) => void;
  mainIndex: number;
  setMainIndex: (index: number) => void;
  isSequencing: boolean;
  sequenceMap: Record<number, number>;
  onSequenceSelect: (index: number) => void;
  onImageClick?: (index: number) => void;
};

export default function ImageGrid({
  images,
  onDelete,
  isSequencing,
  sequenceMap,
  onSequenceSelect,
  onImageClick,
}: ImageGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
      {images.map((file, index) => {
        const isLast = index === images.length - 1;
        const sequenceNum = sequenceMap[index];

        return (
          <div
            key={index}
            className="relative shadow-sm rounded-xl overflow-hidden h-[120px] w-full border border-gray-300"
          >
            {/* Clickable image for modal (only if not sequencing) */}
            <img
              src={URL.createObjectURL(file)}
              className="object-cover w-full h-full rounded cursor-pointer"
              alt={`Image ${images.length - index}`}
              onClick={() => {
                if (!isSequencing) onImageClick?.(index);
              }}
            />
            {/* Sequencing number */}
            {isSequencing && sequenceMap[index] !== undefined && (
              <span className="absolute top-1 left-1 bg-primary text-white text-xs w-6 h-6 rounded-full flex items-center justify-center shadow">
                {sequenceMap[index] + 1}
              </span>
            )}

            {/* Delete icon */}
            {!isSequencing && (
              <button
                onClick={() => onDelete(index)}
                className="absolute bottom-1 right-1 bg-black/60 text-white p-1 rounded-md shadow"
              >
                <MdDelete size={14} />
              </button>
            )}
            {!isSequencing && isLast && (
              <span className="absolute top-1 left-1 bg-primary text-white text-xs px-2 py-0.5 rounded-full shadow">
                Main
              </span>
            )}
            {/* Overlay for reorder select */}
            {isSequencing && (
              <button
                onClick={() => onSequenceSelect(index)}
                className="absolute inset-0 w-full h-full bg-black/10"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
