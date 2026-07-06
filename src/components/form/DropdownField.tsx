import React from "react";
import { Field } from "formik";

interface DropdownFieldProps {
  name: string;
  label?: string;
  value?: string | number | null;
  options?: { label: string; value: string | number }[];
  disabled?: boolean;
  loading?: boolean;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const DropdownField: React.FC<DropdownFieldProps> = ({
  name,
  label,
  value,
  options,
  disabled = false,
  loading = false,
  onChange,
}) => {
  return (
    <div className="form-control text-left">
      {label && (
        <label
          htmlFor={name}
          className="block mb-1 text-sm font-semibold text-gray-700"
        >
          {label}
        </label>
      )}

      <div className="relative">
        <Field
          as="select"
          id={name}
          name={name}
          disabled={disabled || loading}
          value={value ?? ""}
          onChange={onChange}
          className={`select  w-full border md:px-4 md:py-2 px-1 py-0  rounded-md text-sm  bg-white shadow-sm transition-all duration-200 
            ${disabled || loading ? "bg-gray-100 text-gray-500" : "text-gray-700"} 
            focus:outline-none focus:ring-2 focus:ring-primary`}
        >
          <option value="">
            {loading
              ? `Loading ${label || name}...`
              : `Select ${label || name}`}
          </option>
          {!loading &&
            options &&
            options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
        </Field>

        {loading && (
          <div className="absolute inset-y-0 right-3 flex items-center">
            <svg
              className="animate-spin h-4 w-4 text-primary"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
};

export default DropdownField;
