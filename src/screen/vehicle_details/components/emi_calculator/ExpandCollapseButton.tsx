// ExpandCollapseButton.tsx
import React from "react";
import { IoChevronDownSharp } from "react-icons/io5";

interface ExpandCollapseButtonProps {
  isOpen: boolean;
  onToggle: () => void;
}

const ExpandCollapseButton: React.FC<ExpandCollapseButtonProps> = ({
  isOpen,
  onToggle,
}) => {
  return (
    <button
      type="button"
      aria-expanded={isOpen}
      onClick={onToggle}
      className="w-full inline-flex items-center justify-center gap-2 text-sm font-semibold px-4 py-1.5 rounded-lg bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 border border-gray-300 transition-all duration-200 hover:shadow"
    >
      {isOpen ? "Collapse  EMI Calculator" : "Expand EMI Calculator"}
      <IoChevronDownSharp
        size={20}
        className={`transform transition-transform duration-300 ${
          isOpen ? "rotate-180" : "rotate-0"
        }`}
      />
    </button>
  );
};

export default ExpandCollapseButton;
