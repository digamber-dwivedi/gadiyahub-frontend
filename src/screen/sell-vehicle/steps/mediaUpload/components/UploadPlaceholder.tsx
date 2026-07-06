import React from "react";
import { BsCloudUpload } from "react-icons/bs";

const MAX_IMAGES = 15;

export default function UploadPlaceholder({ onOpen }: { onOpen: () => void }) {
  return (
    <div
      className="cursor-pointer flex flex-col items-center justify-center w-full border-2 border-dashed border-primary rounded-xl p-6 text-center hover:bg-primary hover:text-white"
      onClick={onOpen}
      role="button"
    >
      <BsCloudUpload className="text-3xl mb-2" />
      <p className="font-semibold">Upload Images</p>
      <span className="text-sm">(Max {MAX_IMAGES} images)</span>
    </div>
  );
}
