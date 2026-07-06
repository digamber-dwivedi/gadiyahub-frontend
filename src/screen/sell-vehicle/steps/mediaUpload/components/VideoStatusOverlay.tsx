import React from "react";
import { FiLoader } from "react-icons/fi";

type Props = {
  fileName?: string;
  uploadProgress: Record<string, number>;
  isCompressing: boolean;
};

export default function VideoStatusOverlay({
  fileName,
  uploadProgress,
  isCompressing,
}: Props) {
  const progress = fileName ? uploadProgress[fileName] : undefined;
  if (!isCompressing && (progress === undefined || progress >= 100))
    return null;

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50">
      <FiLoader className="animate-spin text-4xl text-white mb-2" />
      {typeof progress === "number" ? (
        <div className="text-sm text-white">
          Uploading video — {Math.round(progress)}% completed
        </div>
      ) : (
        <div className="text-sm text-white">
          Processing video... Please wait
        </div>
      )}
    </div>
  );
}
