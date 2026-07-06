"use client";
import React, { useEffect, useCallback } from "react";
import { similerProps } from "@/types";
import SimilarModelCard from "./SimilarModelCard";
const SimilarModal: React.FC<similerProps> = ({
  isOpen,
  onClose,
  vehicles,
}) => {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    },
    [onClose]
  );
  useEffect(() => {
    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, handleKeyDown]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 z-[9999] flex items-center justify-center min-h-[50vh]"
      onClick={onClose} // click outside to close
    >
      <div
        className="bg-white max-w-4xl w-full p-6 rounded-lg shadow-lg relative"
        onClick={(e) => e.stopPropagation()} // prevent close on content click
      >
        <button
          type="button"
          onClick={onClose}
          className="btn btn-sm btn-circle btn-primary absolute right-2 top-2"
          aria-label="Close Modal"
        >
          ✕
        </button>

        <h2 className="text-lg font-semibold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent inline pb-4 mb-4">
          Similar Vehicles
        </h2>
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4 max-h-[70vh] overflow-y-auto mt-3">
          {vehicles?.slice(0, 6)?.map((v) => (
            <SimilarModelCard key={v.id} vehicle={v} />
          ))}
        </div>
      </div>
    </div>
  );
};
export default SimilarModal;
