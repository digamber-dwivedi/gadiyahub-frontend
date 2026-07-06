import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  ChangeEvent,
} from "react";
import { IoCloudUploadOutline } from "react-icons/io5";
import { MdDelete } from "react-icons/md";
import showToast from "@/shared/utils/toast";
import { MediaUploadEditorProps } from "./type";

const MAX_IMAGES = 15;

const MediaUploadEditor: React.FC<MediaUploadEditorProps> = ({
  images,
  setImages,
  mainImageIndex,
  setMainImageIndex,
  video,
  setVideo,
  existingCount = 0,
}) => {
  const imageInputGalleryRef = useRef<HTMLInputElement | null>(null);
  const imageInputCameraRef = useRef<HTMLInputElement | null>(null);
  const videoInputRef = useRef<HTMLInputElement | null>(null);
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [previewVideoUrl, setPreviewVideoUrl] = useState<string | null>(null);
  const [isSequencing, setIsSequencing] = useState(false);
  const [sequenceOrder, setSequenceOrder] = useState<number[]>([]);
  const newImagesCount = images.length;
  const totalCount = existingCount + newImagesCount;
  const remainingSlots = Math.max(0, MAX_IMAGES - totalCount);

  useEffect(() => {
    if (video && typeof video !== "string") {
      const url = URL.createObjectURL(video);
      setPreviewVideoUrl(url);
      return () => {
        URL.revokeObjectURL(url);
        setPreviewVideoUrl(null);
      };
    }
    setPreviewVideoUrl(null);
  }, [video]);

  // map index -> sequence position
  const sequenceMap = useMemo(() => {
    const map: Record<number, number> = {};
    sequenceOrder.forEach((idx, pos) => {
      map[idx] = pos;
    });
    return map;
  }, [sequenceOrder]);

  const onSequenceSelect = useCallback((index: number) => {
    setSequenceOrder((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  }, []);

  const reorderImages = useCallback(
    (newOrder?: number[]) => {
      const orderToUse =
        Array.isArray(newOrder) && newOrder.length ? newOrder : sequenceOrder;

      if (!orderToUse || orderToUse.length === 0) {
        setSequenceOrder([]);
        setIsSequencing(false);
        return;
      }

      const uniqueValid = Array.from(
        new Set(orderToUse.filter((i) => i >= 0 && i < images.length))
      );
      const orderedFiles = uniqueValid.map((i) => images[i]).filter(Boolean);
      const remainingIndexes = images
        .map((_, idx) => idx)
        .filter((i) => !uniqueValid.includes(i));

      const finalImages = [
        ...orderedFiles,
        ...remainingIndexes.map((i) => images[i]),
      ].filter(Boolean);

      setImages(finalImages);
      setMainImageIndex(0);
      setSequenceOrder([]);
      setIsSequencing(false);
    },
    [images, sequenceOrder, setImages, setMainImageIndex]
  );

  const onSaveSequence = useCallback(() => {
    reorderImages(sequenceOrder);
  }, [reorderImages, sequenceOrder]);

  const handleRemoveImage = (index: number) => {
    const updated = images.filter((_, i) => i !== index);
    setImages(updated);
    if (mainImageIndex === index) setMainImageIndex(0);
    else if (mainImageIndex > index) setMainImageIndex(mainImageIndex - 1);
  };

  const handleImageSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files?.length) return;

    const filesArray = Array.from(files);
    const availableSlots = Math.max(
      0,
      MAX_IMAGES - (existingCount + images.length)
    );

    if (availableSlots <= 0) {
      showToast.error(`Maximum ${MAX_IMAGES} images reached.`);
      e.currentTarget.value = "";
      return;
    }

    if (filesArray.length > availableSlots) {
      showToast.error(`You can add only ${availableSlots} more image(s).`);
    }

    const toAdd = filesArray.slice(0, availableSlots);
    setImages((prev) => [...prev, ...toAdd].slice(0, MAX_IMAGES));
    e.currentTarget.value = "";
  };

  return (
    <>
      {/* Upload modal */}
      <dialog
        id="upload_modal"
        className={`modal sm:modal-bottom md:modal-middle ${
          isUploadModalOpen ? "modal-open" : ""
        }`}
      >
        <div className="modal-box relative bg-white/40 backdrop-blur-md border border-white/20 shadow-xl rounded-2xl">
          <button
            onClick={() => setIsUploadModalOpen(false)}
            className="absolute right-4 top-4 text-white bg-red-500 hover:bg-red-600 rounded-full w-6 h-6 transition duration-300"
          >
            ✕
          </button>
          <div className="flex flex-col items-center justify-center text-center space-y-2 mt-2">
            <div className="bg-gradient-to-br from-primary to-pink-500 text-white p-4 rounded-full shadow-lg">
              <IoCloudUploadOutline className="text-4xl md:text-5xl" />
            </div>
            <h3 className="text-xl md:text-2xl font-bold text-white">
              Upload Image
            </h3>
            <p className="text-primary text-sm">
              Choose an option to upload your media
            </p>
          </div>
          <div className="flex flex-col mt-6 gap-4 px-4">
            <button
              className={`btn ${
                totalCount >= MAX_IMAGES ? "btn-disabled" : "btn-primary"
              } text-white hover:scale-105 transition transform duration-300`}
              onClick={() => {
                if (totalCount >= MAX_IMAGES) {
                  showToast.error(`Maximum ${MAX_IMAGES} images reached.`);
                  return;
                }
                /Mobi|Android/i.test(navigator.userAgent)
                  ? imageInputCameraRef.current?.click()
                  : imageInputGalleryRef.current?.click();
                setIsUploadModalOpen(false);
              }}
            >
              Upload from Camera
            </button>
            <button
              className={`btn ${
                totalCount >= MAX_IMAGES
                  ? "btn-disabled"
                  : "btn-outline btn-primary"
              } hover:scale-105 transition transform duration-300`}
              onClick={() => {
                if (totalCount >= MAX_IMAGES) {
                  showToast.error(`Maximum ${MAX_IMAGES} images reached.`);
                  return;
                }
                imageInputGalleryRef.current?.click();
                setIsUploadModalOpen(false);
              }}
            >
              Upload from Gallery
            </button>

            <div className="text-sm text-gray-300 mt-2">
              {totalCount >= MAX_IMAGES ? (
                <span>
                  Maximum {MAX_IMAGES} images selected. Delete one to add new.
                </span>
              ) : (
                <span>
                  {remainingSlots} slot(s) left — total {existingCount} existing
                  image(s) on server.
                </span>
              )}
            </div>
          </div>
        </div>
      </dialog>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="md:w-1/3 space-y-4">
          <div className="flex flex-col gap-4">
            <button
              onClick={() => setIsUploadModalOpen(true)}
              className="h-35 border-dashed cursor-pointer rounded-xl text-primary text-center border-2 font-semibold place-items-center w-full p-4"
            >
              <IoCloudUploadOutline className="text-primary text-2xl mx-auto" />
              Upload Image
              <p className="text-gray-500 font-medium text-xs mt-1">
                Max {MAX_IMAGES} images allowed. First image will be your main
                image.
              </p>
            </button>

            <input
              ref={imageInputGalleryRef}
              type="file"
              accept="image/*"
              multiple
              hidden
              onChange={handleImageSelect}
            />

            {!video && (
              <>
                <button
                  onClick={() => videoInputRef.current?.click()}
                  className="h-35 border-dashed rounded-xl cursor-pointer text-primary text-center border-2 font-semibold place-items-center w-full p-4"
                >
                  <IoCloudUploadOutline className="text-primary text-2xl mx-auto" />
                  Upload Video
                  <p className="text-gray-500 font-medium text-xs mt-1">
                    Only 1 video allowed. Max 5MB.
                  </p>
                </button>
                <input
                  ref={videoInputRef}
                  type="file"
                  accept="video/*"
                  hidden
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) setVideo(file);
                  }}
                />
              </>
            )}
          </div>
        </div>

        <div className="md:w-2/3 space-y-4">
          {previewVideoUrl && (
            <div className="relative w-full max-w-md h-48 rounded-md overflow-hidden border border-gray-300">
              <video
                src={previewVideoUrl}
                controls
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setVideo(null)}
                className="absolute top-0 right-0 bg-red-600 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center"
              >
                ✕
              </button>
            </div>
          )}
          <div>
            <button
              className="btn btn-primary"
              onClick={
                isSequencing ? onSaveSequence : () => setIsSequencing(true)
              }
              type="button"
            >
              {isSequencing ? "Save Sequence" : "Reorder Images"}
            </button>

            {isSequencing && (
              <button
                className="btn btn-ghost"
                onClick={() => {
                  setIsSequencing(false);
                  setSequenceOrder([]);
                }}
              >
                Cancel
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-3 mt-2">
            {images.map((img, index) => {
              const src =
                typeof img === "string" ? img : URL.createObjectURL(img);
              const seqIndex = sequenceMap[index];

              return (
                <div
                  key={index}
                    className="relative w-31 h-31 border-4 rounded-md cursor-pointer"
                >
                  <img
                    src={src}
                    alt={`Image ${index + 1}`}
                      className="object-cover w-full h-full rounded cursor-pointer"
                    onClick={() =>
                      isSequencing
                        ? onSequenceSelect(index)
                        : setMainImageIndex(index)
                    }
                  />

                  {isSequencing && seqIndex !== undefined && (
                    <span className="absolute top-1 left-1 bg-primary text-white text-xs w-6 h-6 rounded-full flex items-center justify-center shadow">
                      {seqIndex + 1}
                    </span>
                  )}

                  {!isSequencing && (
                    <button
                      onClick={() => handleRemoveImage(index)}
                      className="absolute bottom-1 right-1 bg-black/60 text-white p-1 rounded-md shadow"
                    >
                      <MdDelete size={14} />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default MediaUploadEditor;
