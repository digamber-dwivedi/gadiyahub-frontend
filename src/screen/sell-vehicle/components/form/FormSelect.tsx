// components/form/FormSelect.tsx

import React from "react";
import { IconType } from "react-icons";

interface FormSelectProps {
  label?: string;
  value: string | number;
  onChange: (value: string) => void;
  options: { label: string; value: string | number }[];
  error?: string;
  size?: "sm" | "md" | "lg";
  placeholder?: string;
  disabled?: boolean;
  Icon?: IconType;
  isLoading?: boolean; // ✅ new
}

export default function FormSelect({
  label,
  value,
  onChange,
  options,
  error,
  disabled = false,
  placeholder = "",
  size = "md",
  Icon,
  isLoading = false,
}: FormSelectProps) {
  const sizeClasses = {
    sm: "p-2 text-[14px] ",
    md: "p-3 text-[15px]",
    lg: "p-4 text-[16px]",
  };

  return (
    <div className="w-full relative">
      {label && (
        <label className="flex sm:text-[17px] text-[16px]  items-center justify-start font-normal text-[#727272] mb-2">
          {Icon && <Icon className="me-2 text-xl sm:text-2xl"  />} {label}
        </label>
      )}

      <select
        value={value}
        disabled={disabled || isLoading}
        onChange={(e) => onChange(e.target.value)}
        className={`
          w-full
          rounded-lg
          border-2 border-primary/70
          outline-none
          bg-white
          transition-all duration-200
          ${sizeClasses[size]}
          ${
            error
              ? "border-red-500 focus:ring-1 focus:ring-red-300"
              : "focus:ring-1 focus:ring-primary focus:border-primary"
          }
          ${disabled || isLoading ? "bg-gray-100 text-gray-400 cursor-not-allowed" : ""}
        `}
      >
        {!isLoading && (
          <>
            <option value="">{`Select ${placeholder}`}</option>
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </>
        )}
      </select>

      {/* 🔄 SPINNER */}
      {isLoading && (
        <div className="absolute right-3 top-[10px]">
          <span className="loading loading-spinner text-primary"></span>
        </div>
      )}

      {/* ERROR MESSAGE */}
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  );
}
