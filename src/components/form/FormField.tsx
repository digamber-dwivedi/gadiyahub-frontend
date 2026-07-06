"use client";

import { Field, useField } from "formik";
import { useId, useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

/* ======================
   TYPES
====================== */
type Option =
  | { id: string | number; name: string }
  | { value: string | number; label: string };

interface FormFieldProps {
  name: string;
  label?: string;
  type?: string;
  as?: "input" | "select" | "textarea";
  placeholder?: string;
  options?: Option[];
  disabled?: boolean;
  loading?: boolean;
  loadingText?: string;
  className?: string;
  multiple?: boolean;
  helperText?: string;
  required?: boolean;
  size?: "sm" | "md" | "lg";
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  inputProps?: React.InputHTMLAttributes<HTMLInputElement>;
  onChange?: (
    e: React.ChangeEvent<any>,
    helpers: { setValue: (val: any) => void }
  ) => void;
}

const FormField = ({
  name,
  label,
  type = "text",
  as = "input",
  options = [],
  disabled = false,
  loading = false,
  loadingText = "Loading...",
  className = "",
  placeholder,
  helperText,
  required = false,
  size = "md",
  rightIcon,
  inputProps,
  onChange,
}: FormFieldProps) => {
  const [field, meta, helpers] = useField(name);
  const id = useId();
  const [showPassword, setShowPassword] = useState(false);

  const sizes = {
    sm: "h-8 text-sm px-2",
    md: "h-10 text-sm px-3",
    lg: "h-12 text-base px-4",
  };

  const textareaSizes = {
    sm: "min-h-[80px] px-2 py-1",
    md: "min-h-[100px] px-3 py-2",
    lg: "min-h-[120px] px-4 py-3",
  };

  const baseInput = `
    w-full rounded-md bg-white border
    text-gray-800 transition-all
    placeholder:text-gray-400
    focus:outline-none
    disabled:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-60
  `;

  const stateStyle =
    meta.touched && meta.error
      ? "border-red-500 ring-2 ring-red-500/20"
      : "border-gray-300 focus:border-blue-600 focus:ring-4 focus:ring-blue-500/20";

  const resolveOption = (opt: Option) => ({
    value: "value" in opt ? opt.value : opt.id,
    label: "label" in opt ? opt.label : opt.name,
  });

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (onChange) return onChange(e, helpers);

    helpers.setValue(e.target.value);
  };

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          htmlFor={id}
          className={`block text-sm ${
            meta.touched && meta.error ? "text-red-600" : "text-gray-700"
          }`}
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      <div className="relative">
        {as === "select" ? (
          <Field
            as="select"
            id={id}
            name={name}
            value={field.value || ""}
            disabled={disabled || loading}
            onChange={handleSelectChange}
            onBlur={field.onBlur}
            className={`
              ${baseInput}
              ${sizes[size]}
              ${stateStyle}
              ${className}
            `}
          >
            <option value="" disabled>
              {loading ? loadingText : placeholder || `Select ${label}`}
            </option>

            {!loading &&
              options.map((opt, idx) => {
                const { value, label } = resolveOption(opt);
                return (
                  <option key={idx} value={value}>
                    {label}
                  </option>
                );
              })}
          </Field>
        ) : (
          <>
            <Field
              as={as}
              id={id}
              type={type === "password" && showPassword ? "text" : type}
              {...field}
              {...inputProps}
              disabled={disabled}
              placeholder={placeholder}
              className={`
                ${baseInput}
                ${as === "textarea" ? textareaSizes[size] : sizes[size]}
                ${stateStyle}
                ${rightIcon || type === "password" ? "pr-11" : ""}
                ${className}
              `}
            />

            {type === "password" && (
              <button
                type="button"
                onClick={() => setShowPassword((s) => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            )}
          </>
        )}
      </div>

      {meta.touched && meta.error && (
        <p className="text-xs text-red-600">{meta.error}</p>
      )}

      {helperText && !meta.error && (
        <p className="text-xs text-gray-500">{helperText}</p>
      )}
    </div>
  );
};

export default FormField;
