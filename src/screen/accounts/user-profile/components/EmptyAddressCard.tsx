"use client";

import React from "react";
import { FiMapPin } from "react-icons/fi";

type EmptyAddressCardProps = {
  onAdd?: () => void;
};

const EmptyAddressCard: React.FC<EmptyAddressCardProps> = ({ onAdd }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-gray-300 bg-gray-50 px-6 py-8 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
        <FiMapPin size={22} />
      </div>

      <div>
        <p className="text-sm font-semibold text-gray-800">Address not added</p>
        <p className="mt-1 text-xs text-gray-500">
          Please add your address to complete your profile
        </p>
      </div>

      {onAdd && (
        <button
          type="button"
          onClick={onAdd}
          className="mt-2 inline-flex items-center rounded-lg bg-primary px-4 py-1.5 text-xs font-medium text-white hover:bg-primary/90"
        >
          Add Address
        </button>
      )}
    </div>
  );
};

export default EmptyAddressCard;
