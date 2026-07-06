import React from "react";
import { FcCamera, FcGallery } from "react-icons/fc";
import { FaAngleRight } from "react-icons/fa";

type Props = {
  open: boolean;
  onClose: () => void;
  onPick: (type: "camera" | "gallery") => void;
};

export default function ImagePickerModal({ open, onClose, onPick }: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative bg-white rounded-lg shadow-lg w-full max-w-md mx-auto p-4">
        <div className="flex justify-between items-center">
          <h3 className="font-bold text-sm sm:text-lg">Select Upload Source</h3>
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="text-xs inline-flex items-center text-red-600 underline"
          >
            Sample Photo Upload <FaAngleRight />
          </a>
        </div>

        <div className="mt-4 flex flex-col gap-3">
          <button className="btn btn-primary" onClick={() => onPick("camera")}>
            <FcCamera className="mr-2" /> Upload from Camera
          </button>

          <button className="btn btn-outline" onClick={() => onPick("gallery")}>
            <FcGallery className="mr-2" /> Upload from Gallery
          </button>
        </div>

        <div className="mt-3 flex justify-end">
          <button className="btn btn-sm text-error" onClick={onClose}>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
