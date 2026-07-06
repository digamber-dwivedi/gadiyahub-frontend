import { MdDelete } from "react-icons/md";
import { FiLoader } from "react-icons/fi";
interface ImageGridProps {
  images: File[];
  previewUrls?: string[];
  uploadProgressMap?: Record<string, number>;
  sizeStatMap?: Record<string, { origBytes: number; compBytes: number }>;
  onDelete: (index: number) => void;
  isSequencing?: boolean;
  sequenceMap?: Record<number, number>;
  onSequenceSelect?: (index: number) => void;
  onImageClick?: (index: number) => void;
}

export default function ImageGrid({
  images,
  previewUrls = [],
  uploadProgressMap = {},
  sizeStatMap = {},
  onDelete,
  isSequencing,
  sequenceMap = {},
  onSequenceSelect,
  onImageClick,
}: ImageGridProps) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5">
      {images.map((file, index) => {
        const seqIndex = sequenceMap ? sequenceMap[index] : undefined;
        const preview = previewUrls[index] ?? "";
        const progress = uploadProgressMap[file.name];
        const stat = sizeStatMap[file.name];

        return (
          <div
            key={index}
            className="relative shadow-sm rounded-xl overflow-hidden h-[120px] border border-gray-300"
          >
            {preview && (
              <img
                src={preview}
                className="object-cover w-full h-full rounded cursor-pointer"
                alt={`Image ${index + 1}`}
                onClick={() => {
                  if (!isSequencing) onImageClick?.(index);
                }}
              />
            )}
            {/* Sequencing number */}
            {isSequencing && seqIndex !== undefined && (
              <span className="absolute top-1 left-1 bg-primary text-white text-xs w-6 h-6 rounded-full flex items-center justify-center shadow">
                {seqIndex + 1}
              </span>
            )}

            {/* Per-image upload overlay */}
            {progress !== undefined && progress < 100 && (
              <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white">
                <div className="flex items-center gap-2">
                  <FiLoader className="animate-spin" />
                  <div className="text-sm">{Math.round(progress)}%</div>
                </div>
                {stat && (
                  <div className="text-[10px] mt-2 text-gray-100">
                    {(stat.origBytes / 1024).toFixed(0)}KB →{" "}
                    {(stat.compBytes / 1024).toFixed(0)}KB
                  </div>
                )}
              </div>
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

            {/* Overlay for reorder select */}
            {isSequencing && (
              <button
                onClick={() => onSequenceSelect?.(index)}
                className="absolute inset-0 w-full h-full bg-black/10"
                aria-label={`Select image ${index + 1} for sequencing`}
                type="button"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
