"use client";
import React from "react";
import { AiOutlineDelete } from "react-icons/ai";
import { TbEdit } from "react-icons/tb";
import { AddressCardProps } from "../type";

const AddressCard: React.FC<AddressCardProps> = ({
  addr,
  isEditing,
  onEdit,
  onDelete,
}) => {
  return (
    <div
      key={addr.id}
      className="bg-[#FAFAFA] border border-gray-200 shadow-sm p-3 sm:p-4 rounded-lg flex items-start justify-between"
    >
      {/* Left: Address Details */}
      <div className="w-full pr-2">
        <p className="font-semibold text-primary text-sm sm:text-base">
          {addr.type} Address
        </p>

        <p className="text-xs sm:text-sm text-gray-700 mt-1">
          {addr.street} – {addr.pincode}
        </p>
      </div>

      {/* Right: Actions */}
      <div className="text-gray-600 flex flex-col sm:flex-row gap-3 items-center">
        {/* Edit */}
        <div data-tip="Edit" className="tooltip tooltip-primary tooltip-top">
          <TbEdit
            className="text-primary cursor-pointer text-lg sm:text-xl hover:scale-110 transition-transform"
            onClick={() => onEdit(addr.id)}
          />
        </div>

        {/* Delete */}
        <div data-tip="Delete" className="tooltip tooltip-error tooltip-top">
          <AiOutlineDelete
            className="text-red-600 cursor-pointer text-lg sm:text-xl hover:scale-110 transition-transform"
            onClick={() => onDelete(addr.id)}
          />
        </div>
      </div>
    </div>
  );
};

export default AddressCard;
