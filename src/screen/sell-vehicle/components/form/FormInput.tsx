// components/common/FormInput.tsx

import React from "react";
import { IconType } from "react-icons";

interface FormInputProps {
  label?: string;
  value: string | number;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
  helpText?: string;
  error?: string;
  Icon?: IconType;
  size?: "sm" | "md" | "lg";
  maxLength?: number;
}

export default function FormInput({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  helpText,
  error,
  Icon,
  size = "md",
  maxLength,
}: FormInputProps) {
  const sizeClasses = {
    sm: "p-2 text-[14px] ",
    md: "p-3 text-[15px]",
    lg: "p-4 text-[16px]",
  };

  return (
    <div className="w-full">
      {label && (
        <label className=" flex sm:text-[17px] text-[16px] items-center justify-start font-normal text-[#727272] mb-2">
          {Icon && <Icon className="me-2 sm:text-2xl text-xl" />} {label}
        </label>
      )}

      <input
        type={type}
        value={value}
        maxLength={maxLength}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={`
          w-full
          rounded-lg
          border-2 border-primary/70 mb-1
          outline-none
          bg-white
          transition-all duration-200
          ${sizeClasses[size]}
          ${
            error
              ? "border-red-500 focus:ring-1 focus:ring-red-300"
              : "focus:ring-1 focus:ring-primary focus:border-primary"
          }
        `}
      />

      {helpText && !error && (
        <p className="text-xs text-gray-500 mt-1">{helpText}</p>
      )}

      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  );
}
