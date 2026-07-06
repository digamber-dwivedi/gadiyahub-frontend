import React from "react";
import { FaPlus } from "react-icons/fa6";

const AddIconPlaceholder = () => {
  return (
    <div className="flex flex-col items-center justify-center md:mb-4 mb-2">
      <div className="md:w-16 md:h-16 w-12 h-12 rounded-full border-2 border-dashed border-gray-400 flex items-center justify-center">
        <FaPlus className="text-gray-500 md:text-xl text-lg" />
      </div>
      <span className="text-sm text-gray-500 md:mt-2 mt-1">Add Vehicle</span>
    </div>
  );
};

export default AddIconPlaceholder;
