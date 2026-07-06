"use client";

import React from "react";

interface RcResultModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  message: string;
}

const RcResultModal: React.FC<RcResultModalProps> = ({
  open,
  onClose,
  title,
  message,
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-lg p-6 w-full max-w-md text-center">
        <h2 className={`text-lg font-semibold mb-2 ${"text-red-600"}`}>
          {title}
        </h2>

        <p className="text-gray-700 mb-5">{message}</p>

        <button
          onClick={onClose}
          className="px-6 py-2 rounded-lg text-white bg-red-600"
        >
          OK
        </button>
      </div>
    </div>
  );
};

export default RcResultModal;
