"use client";

import { useEffect, useRef, useState } from "react";
import { BsCloudUpload } from "react-icons/bs";
import { RxCross2 } from "react-icons/rx";
import { FcCamera, FcGallery } from "react-icons/fc";
import { FaAngleRight } from "react-icons/fa";
import ImageGrid from "./ImageGrid";
import { RippleButton } from "@/components/ui/button";
import { CustomSwiper } from "@/components/comman";
import SamplePhotoUpload from "./SamplePhotoUpload";

const MAX_IMAGES = 20;

type Media = {
  images: File[];
  video: File | null;
};

type Props = {
  onNext: () => void;
  onBack: () => void;
  formData: {
    media?: Media;
  };
  setFormData: React.Dispatch<React.SetStateAction<{ media?: Media }>>;
};

export default function MediaUpload({
  onNext,
  onBack,
  formData,
  setFormData,
}: Props) {
  const [images, setImages] = useState<File[]>(formData.media?.images || []);
  const [video, setVideo] = useState<File | null>(
    formData.media?.video || null
  );
  const [mainImageIndex, setMainImageIndex] = useState<number>(0);
  const [activeModalIndex, setActiveModalIndex] = useState<number | null>(null);
  const [isSequencing, setIsSequencing] = useState(false);
  const [sequenceOrder, setSequenceOrder] = useState<number[]>([]);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const [showImagePickerModal, setShowImagePickerModal] = useState(false);
  const [showSampleModal, setShowSampleModal] = useState(false);

  useEffect(() => {
    setFormData((prev) => ({ ...prev, media: { images, video } }));
  }, [images, video, setFormData]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setImages((prev) => [...files, ...prev]);
  };

  const handleDeleteImage = (index: number) => {
    const updated = images.filter((_, i) => i !== index);
    setImages(updated);
    setMainImageIndex((prev) => (prev >= index ? Math.max(0, prev - 1) : prev));
  };

  const reorderImages = () => {
    const ordered = [
      ...sequenceOrder,
      ...images.map((_, i) => i).filter((i) => !sequenceOrder.includes(i)),
    ].map((i) => images[i]);
    setImages(ordered);
    setSequenceOrder([]);
    setIsSequencing(false);
  };

  const triggerInput = (source: "camera" | "gallery") => {
    setShowImagePickerModal(false);
    (source === "camera" ? cameraInputRef : galleryInputRef).current?.click();
  };

  return (
    <div className="bg-base-100 rounded shadow sm:p-6 p-3 space-y-6 min-h-[60vh]">
      {activeModalIndex !== null && (
        <dialog className="modal modal-open ">
          <div className="modal-box p-3 max-w-4xl">
            <CustomSwiper
              data={images}
              breakpoints={{ 300: { slidesPerView: 1, spaceBetween: 10 } }}
              renderSlide={(item) => (
                <img
                  src={URL.createObjectURL(item)}
                  alt="image"
                  className="w-full rounded-xl h-[50vh] object-cover"
                />
              )}
            />
            <div className="modal-action mt-2">
              <button
                className="btn btn-sm"
                onClick={() => setActiveModalIndex(null)}
              >
                Close
              </button>
            </div>
          </div>
        </dialog>
      )}

      {showImagePickerModal && (
        <dialog className="modal modal-bottom sm:modal-middle" open>
          <div className="modal-box p-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-sm sm:text-lg">
                Select Upload Source
              </h3>
              <a
                href="#"
                onClick={() => setShowSampleModal(true)}
                className="text-xs inline-flex items-center text-red-600 underline"
              >
                Sample Photo Upload <FaAngleRight />
              </a>
            </div>
            <div className="mt-4 flex flex-col gap-3">
              <button
                className="btn btn-primary"
                onClick={() => triggerInput("camera")}
              >
                <FcCamera /> Upload from Camera
              </button>
              <button
                className="btn btn-outline"
                onClick={() => triggerInput("gallery")}
              >
                <FcGallery /> Upload from Gallery
              </button>
            </div>
            <div className="modal-action">
              <button
                className="btn btn-sm text-error"
                onClick={() => setShowImagePickerModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </dialog>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4 bg-white pb-2 shadow h-fit rounded-b-xl z-10 max-md:sticky top-0">
          <h3 className="text-[20px] font-extrabold text-primary">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Upload Image and Video
            </span>
            <span className="block h-1 w-20 bg-primary mt-2 rounded-full"></span>
          </h3>

          <div
            className={`flex gap-3 ${images.length === 0 ? "flex-col" : "flex-col-reverse"} md:sticky top-3`}
          >
            {images.length === 0 ? (
              <div
                onClick={() => setShowImagePickerModal(true)}
                className="cursor-pointer flex flex-col items-center justify-center w-full border-2 border-dashed border-primary rounded-xl p-6 text-center hover:bg-primary hover:text-white"
              >
                <BsCloudUpload className="text-3xl mb-2" />
                <p className="font-semibold">Upload Images</p>
                <span className="text-sm">(Max {MAX_IMAGES} images)</span>
              </div>
            ) : (
              <div className="flex gap-3">
                <RippleButton
                  className="w-[49%] text-xs py-3"
                  onClick={() => cameraInputRef.current?.click()}
                >
                  <FcCamera /> Camera
                </RippleButton>
                <RippleButton
                  className="w-[48%] text-xs py-3"
                  onClick={() => galleryInputRef.current?.click()}
                >
                  <FcGallery /> Gallery
                </RippleButton>
              </div>
            )}
            <input
              type="file"
              accept="image/*"
              multiple
              capture="environment"
              ref={cameraInputRef}
              onChange={handleImageUpload}
              className="hidden"
            />
            <input
              type="file"
              accept="image/*"
              multiple
              ref={galleryInputRef}
              onChange={handleImageUpload}
              className="hidden"
            />
            <label className="cursor-pointer flex flex-col items-center justify-center border-2 border-dashed w-full border-primary rounded-xl p-6 text-center hover:bg-primary hover:text-white">
              <BsCloudUpload className="text-3xl mb-2" />
              <p className="font-semibold">Upload Video</p>
              <span className="text-sm">(Only 1 video)</span>
              <input
                type="file"
                accept="video/*"
                onChange={(e) => setVideo(e.target.files?.[0] || null)}
                className="hidden"
              />
            </label>
          </div>
        </div>

        <div className="space-y-6">
          {images.length > 0 && (
            <>
              <div>
                <h4 className="text-sm font-semibold text-gray-600 mb-2">
                  Preview Image
                </h4>
                <CustomSwiper
                  data={images}
                  breakpoints={{ 300: { slidesPerView: 1 } }}
                  renderSlide={(file) => (
                    <img
                      src={URL.createObjectURL(file)}
                      alt="preview"
                      className="w-full h-56 object-cover rounded-xl border shadow cursor-pointer"
                      onClick={() => setActiveModalIndex(images.indexOf(file))}
                    />
                  )}
                />
              </div>
              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-500">
                  Total Images: <strong>{images.length}</strong>
                </p>
                <RippleButton
                  className="btn-primary"
                  onClick={
                    isSequencing ? reorderImages : () => setIsSequencing(true)
                  }
                >
                  {isSequencing ? "Save Sequence" : "Reorder Images"}
                </RippleButton>
              </div>
              <ImageGrid
                images={images}
                onDelete={handleDeleteImage}
                mainIndex={mainImageIndex}
                setMainIndex={setMainImageIndex}
                isSequencing={isSequencing}
                sequenceMap={sequenceOrder.reduce(
                  (acc, val, i) => ({ ...acc, [val]: i }),
                  {}
                )}
                onSequenceSelect={(i) =>
                  !sequenceOrder.includes(i) &&
                  setSequenceOrder([...sequenceOrder, i])
                }
                onImageClick={setActiveModalIndex}
              />
            </>
          )}

          {video && (
            <div>
              <h3 className="text-lg font-semibold mb-2">Uploaded Video</h3>
              <div className="relative w-full max-w-sm">
                <video
                  src={URL.createObjectURL(video)}
                  controls
                  className="rounded w-full"
                />
                <button
                  onClick={() => setVideo(null)}
                  className="absolute top-2 right-2 bg-white text-error p-1 rounded shadow"
                >
                  <RxCross2 className="text-2xl" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {images.length > MAX_IMAGES && (
        <div className="text-error text-sm font-semibold bg-red-100 border border-red-300 p-2 rounded">
          ❌ Only {MAX_IMAGES} images allowed. You have uploaded {images.length}
          . Please remove {images.length - MAX_IMAGES} image(s).
        </div>
      )}

      <div className="flex justify-between pt-4">
        <button className="btn btn-outline" onClick={onBack}>
          Back
        </button>
        <button
          className="btn btn-primary"
          onClick={onNext}
          disabled={images.length > MAX_IMAGES}
        >
          Next
        </button>
      </div>
      {showSampleModal && (
        <SamplePhotoUpload onClose={() => setShowSampleModal(false)} />
      )}
    </div>
  );
}
