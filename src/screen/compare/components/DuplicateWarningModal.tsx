"use client";

import React, { useEffect } from "react";
import { FaExclamationTriangle } from "react-icons/fa";

interface DuplicateWarningModalProps {
  open: boolean;
  onClose: () => void;
}

const DuplicateWarningModal: React.FC<DuplicateWarningModalProps> = ({
  open,
  onClose,
}) => {
  // Prevent background scroll
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full text-center relative animate-fade-in">
        <div className="flex flex-col items-center justify-center">
          <div className="text-red-500 mb-4">
            <FaExclamationTriangle size={48} />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Variant Already Selected
          </h2>
          <p className="text-gray-600 mb-6">
            You’ve already added this variant to the comparison. Please select a
            different one.
          </p>
          <button
            onClick={onClose}
            className="bg-red-500 hover:bg-red-600 text-white font-medium px-6 py-2 rounded-lg transition"
          >
            Okay, Got It
          </button>
        </div>
      </div>
    </div>
  );
};

export default DuplicateWarningModal;
