"use client";

import { FiLoader } from "react-icons/fi";

interface SubmitButtonProps {
  isSubmitting?: boolean;
  label?: string;
  loadingLabel?: string;
  className?: string;
}

const SubmitButton = ({
  isSubmitting = false,
  label = "Submit",
  loadingLabel = "Submitting...",
  className = "",
}: SubmitButtonProps) => {
  return (
    <button
      type="submit"
      disabled={isSubmitting}
      className={`
        btn btn-primary 
        min-w-[100px]
        disabled:opacity-60 disabled:cursor-not-allowed
        ${className}
      `}
    >
      {isSubmitting && (
        <FiLoader className="animate-spin text-white" size={16} />
      )}
      {isSubmitting ? loadingLabel : label}
    </button>
  );
};

export default SubmitButton;
