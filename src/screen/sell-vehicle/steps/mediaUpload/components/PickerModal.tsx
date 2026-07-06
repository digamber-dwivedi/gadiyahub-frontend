"use client";
import { Modal } from "@/components/modal";
import { FaCamera, FaImages } from "react-icons/fa";

export interface PickerModalProps {
  show: boolean;
  replaceIndex: number | null;
  onClose: () => void;
  onCamera: () => void;
  onGallery: () => void;
}

export default function PickerModal({
  show,
  replaceIndex,
  onClose,
  onCamera,
  onGallery,
}: PickerModalProps) {
  return (
    <Modal show={show} onHide={onClose} size="sm">
      <div className="p-4 border-b border-gray-100">
        <h3 className="text-center font-semibold text-[18px] text-primary">
          {replaceIndex !== null ? "Replace Photo" : "Add Photo"}
        </h3>
        <p className="text-center text-sm text-gray-500 mt-0.5">
          Choose a source to upload your image
        </p>
      </div>
      <div className="p-4">
        <div className="grid grid-cols-2 gap-3 mb-5">
          <button
            onClick={() => onCamera()}
            className="group bg-green-50 hover:bg-green-100 rounded-lg p-2 sm:p-4 transition-colors duration-200 border border-green-200"
          >
            <div className="flex flex-col items-center justify-center space-y-2">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                <FaCamera size={20} className="text-white" />
              </div>
              <span className="text-sm font-medium text-green-700">
                Take Photo
              </span>
            </div>
          </button>
          <button
            onClick={() => onGallery()}
            className="group bg-blue-50 hover:bg-blue-100 rounded-lg p-2 sm:p-4 transition-colors duration-200 border border-blue-200"
          >
            <div className="flex flex-col items-center justify-center space-y-2">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                <FaImages size={20} className="text-white" />
              </div>
              <span className="text-sm font-medium text-blue-700">
                Upload from Gallery
              </span>
            </div>
          </button>
        </div>
        <button
          onClick={() => {
            onClose();
          }}
          className="w-full btn btn-outline rounded-full border-gray-200 max-sm:btn-sm"
        >
          Cancel
        </button>
      </div>
    </Modal>
  );
}
