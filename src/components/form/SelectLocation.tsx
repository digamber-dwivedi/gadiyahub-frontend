"use client";

import React from "react";
import { useFormikContext } from "formik";

interface FormikSelectProps {
  name: string;
  label: string;
  options: { label: string; value: string | number }[];
  loading?: boolean;
  disabled?: boolean;
  onChange?: (value: string | number) => void;
}

const SelectLocation: React.FC<FormikSelectProps> = ({
  name,
  label,
  options,
  loading = false,
  disabled = false,
  onChange,
}) => {
  const { values, setFieldValue } = useFormikContext<any>();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const { value } = e.target;
    setFieldValue(name, value);
    if (onChange) onChange(value);
  };

  return (
    <div className="form-control relative my-3">
      <select
        id={name}
        name={name}
        value={values[name] ?? ""}
        onChange={handleChange}
        disabled={loading || disabled}
        className={`border border-gray-200 p-3 sm:p-4 rounded-xl bg-[#FAFAFA] w-full font-semibold shadow text-primary placeholder:text-primary focus:outline-0 focus:border-primary
          ${loading ? "appearance-none pr-10" : ""}`}
      >
        <option value="">{loading ? "Loading..." : `Select ${label}`}</option>
        {!loading &&
          options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
      </select>

      {loading && (
        <div className="absolute right-3 top-1/2 -translate-y-1/2">
          <svg
            className="animate-spin h-5 w-5 text-primary"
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
            ></circle>
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            ></path>
          </svg>
        </div>
      )}
    </div>
  );
};

export default SelectLocation;
