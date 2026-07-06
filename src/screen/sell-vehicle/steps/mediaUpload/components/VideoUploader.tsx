import React from "react";
import { BsCloudUpload } from "react-icons/bs";

const MAX_SECONDS = 60;

export default function VideoUploader({
  videoInputRef,
  onVideoPicked,
  isCompressingVideo,
}: {
  videoInputRef: React.RefObject<HTMLInputElement | null>;
  onVideoPicked: (f: File | null) => void;
  isCompressingVideo: boolean;
}) {
  return (
    <label
      htmlFor="video-upload-input"
      className="relative cursor-pointer flex flex-col items-center justify-center border-2 border-dashed w-full border-primary rounded-xl p-6 text-center hover:bg-primary hover:text-white"
    >
      <BsCloudUpload className="text-3xl mb-2" />
      <p className="font-semibold">Upload Video</p>
      <div className="text-sm flex flex-col items-center gap-1">
        <span>
          (Only up to {MAX_SECONDS} seconds will be uploaded — longer videos
          will be trimmed)
        </span>
        <span className="text-xs text-gray-500">
          (Only one video can be selected)
        </span>
      </div>

      <input
        id="video-upload-input"
        ref={videoInputRef}
        type="file"
        accept="video/*"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: 0,
          cursor: "pointer",
        }}
        onClick={(e) => {
          (e.target as HTMLInputElement).value = "";
        }}
        onChange={(e) => {
          const f = e.target.files?.[0] ?? null;
          onVideoPicked(f);
        }}
      />
      {isCompressingVideo && (
        <div className="mt-2 text-sm">Processing video...</div>
      )}
    </label>
  );
}
