"use client";

import { CardLazyImage } from "@/components/comman";
import { FaTimes } from "react-icons/fa";
import React from "react";

interface VehicleInfoCardProps {
  model: any;
  onRemove: () => void;
}

const VehicleInfoCard: React.FC<VehicleInfoCardProps> = ({
  model,
  onRemove,
}) => {
  if (!model) return null;

  return (
    <div className="relative  h-fit bg-white rounded-2xl border border-gray-200 shadow-md hover:shadow-xl  transition-all duration-300 w-full max-w-sm mx-auto overflow-hidden">
      {/* Remove Button */}
      <button
        onClick={onRemove}
        className="absolute top-1 right-1 bg-white/80 backdrop-blur-md border border-gray-300 hover:border-red-400 p-1 rounded-full text-gray-600 hover:text-red-500 transition-all z-10"
      >
        <FaTimes size={12} />
      </button>
      <div className="relative w-full  overflow-hidden">
        <CardLazyImage
          src={model.modelImage}
          alt={model.modelName}
          className="object-cover w-full h-full transition-transform duration-500 "
        />
      </div>

      <div className="flex flex-col items-start gap-2 px-2 md:px-4 py-2">
        <h3 className="text-md md:text-lg font-semibold text-gray-900 line-clamp-1">
          {model.modelName}
        </h3>
      </div>
    </div>
  );
};

export default VehicleInfoCard;
