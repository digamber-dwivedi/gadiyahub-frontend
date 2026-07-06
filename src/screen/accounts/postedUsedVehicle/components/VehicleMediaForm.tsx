import React from "react";
import { CardLazyImageUsed } from "@/components/comman";
import { MEDIA_BASE } from "@/shared/constants";
import MediaUploadEditor from "../MediaUploadEditor";
import { VehicleMediaProps } from "../type";
import { useVehicleMediaUploader } from "../hooks/useVehicleMediaUploader";

const VehicleMediaForm: React.FC<VehicleMediaProps> = ({
  form,
  setForm,
  mainImageIndex,
  setMainImageIndex,
  images = [],
  existingCount = 0,
  onBack,
  onSave,
  onDeleteImage,
  isSaving,
  videoUrl,
  handleVideo,
}) => {
  const { handleSaveAll, uploading } = useVehicleMediaUploader({
    form,
    setForm,
    onSave,
  });

  return (
    <div className="space-y-4">
      <MediaUploadEditor
        images={form.images}
        setImages={(update) =>
          setForm((prev: any) => ({
            ...prev,
            images: typeof update === "function" ? update(prev.images) : update,
          }))
        }
        mainImageIndex={mainImageIndex}
        setMainImageIndex={setMainImageIndex}
        video={form.video}
        setVideo={(v) =>
          setForm((prev: any) => ({
            ...prev,
            video: typeof v === "function" ? prev.video : v,
          }))
        }
        existingCount={existingCount}
      />

      <div className="flex justify-between pt-4">
        <button onClick={onBack} className="btn btn-outline btn-sm">
          Back
        </button>

        <button
          onClick={handleSaveAll}
          disabled={isSaving || uploading}
          className="btn btn-primary btn-sm"
        >
          {isSaving || uploading ? (
            <span className="loading loading-spinner loading-lg" />
          ) : (
            "Save All"
          )}
        </button>
      </div>

      {/* Server images grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4">
        {images.map((img) => (
          <div key={img.id} className="relative border rounded-md overflow-hidden">
            {img.imageUrl ? (
              <div className="w-full h-40 relative">
                <CardLazyImageUsed
                  src={img.imageUrl}
                  alt="Used Vehicle"
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
            ) : (
              <div className="w-full h-40 bg-gray-200 flex items-center justify-center text-gray-500 text-sm">
                No Image
              </div>
            )}
            <button
              onClick={() => onDeleteImage(img.id, img.imageUrl)}
              className="absolute right-0 top-0 text-white bg-red-500 hover:bg-red-600 rounded-full w-6 h-6"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {videoUrl && (
        <div className="relative w-full max-w-md h-48 rounded-md overflow-hidden border border-gray-300">
          <video
            src={`${MEDIA_BASE.USED_VEHICLE}${videoUrl}`}
            controls
            className="w-full h-full object-cover"
          />
          <button
            onClick={() => handleVideo(videoUrl)}
            className="absolute top-0 right-0 bg-red-600 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
};

export default VehicleMediaForm;
