"use client";
import { FaVideo } from "react-icons/fa";
import { RxCross2 } from "react-icons/rx";

export interface VideoSectionProps {
  video: string | null;
  videoError: string;
  onPickVideo: () => void;
  onRemove: () => void;
}

export default function VideoSection({
  video,
  videoError,
  onPickVideo,
  onRemove,
}: VideoSectionProps) {
  return (
    <div className="space-y-3">
      <div>
        <h2 className="sm:text-xl text-lg font-extrabold">Upload Video</h2>
        <p className="text-xs text-gray-500">
          Only 1 video allowed (Max 60 seconds)
        </p>
      </div>

      <div
        className={`w-full max-w-xl rounded-xl overflow-hidden border-2 transition
          ${videoError ? "border-red-500 bg-red-50 text-red-600" : "border-gray-300 bg-gray-50 text-gray-600"}`}
      >
        {video ? (
          <div className="relative bg-black">
            <video
              src={video}
              controls
              className="w-full aspect-video object-contain bg-black"
            />
            <button
              onClick={onRemove}
              className="absolute top-2 right-2 bg-red-600 text-white p-1.5 rounded-full"
            >
              <RxCross2 size={14} />
            </button>
          </div>
        ) : (
          <div
            onClick={() => onPickVideo()}
            className="w-full aspect-video flex flex-col items-center justify-center cursor-pointer  transition"
          >
            <FaVideo className="text-4xl mb-2" />
            <p className="text-sm font-semibold">Click to upload video</p>
            <p className="text-xs">Max duration: 60 seconds</p>
          </div>
        )}
      </div>

      {videoError && <p className="text-xs text-red-600">{videoError}</p>}
    </div>
  );
}
