// src/components/form/CustomSelectField.tsx
"use client";

import { Field, useField } from "formik";
import React, { useId, useEffect } from "react";
import { FiAlertCircle } from "react-icons/fi";

type RawOption = string | { [k: string]: any };

interface FormInputProps {
  name: string;
  label?: string;
  type?: string;
  as?: "input" | "select" | "textarea";
  placeholder?: string;
  options?: RawOption[];
  valueKey?: string;
  disabled?: boolean;
  className?: string;
  onChangeExtra?: (value: string | number) => void;
}

const CustomSelectField: React.FC<FormInputProps> = ({
  name,
  label,
  type = "text",
  as = "input",
  options = [],
  valueKey = "id",
  disabled = false,
  className = "",
  placeholder,
  onChangeExtra,
}) => {
  const [field, meta, helpers] = useField<any>(name);
  const id = useId();

  // Normalize option -> value (string)
  const getOptionValue = (opt: RawOption): string => {
    if (typeof opt === "string") return opt;
    if (opt[valueKey] !== undefined && opt[valueKey] !== null)
      return String(opt[valueKey]);
    if (opt.name !== undefined && opt.name !== null) return String(opt.name);
    if (opt.id !== undefined && opt.id !== null) return String(opt.id);
    return String(opt);
  };

  // Label text to show in list
  const getOptionLabel = (opt: RawOption): string => {
    if (typeof opt === "string") return opt;
    if (opt.label !== undefined && opt.label !== null) return String(opt.label);
    if (opt.name !== undefined && opt.name !== null) return String(opt.name);
    if (opt[valueKey] !== undefined && opt[valueKey] !== null)
      return String(opt[valueKey]);
    if (opt.id !== undefined && opt.id !== null) return String(opt.id);
    return JSON.stringify(opt);
  };

  useEffect(() => {
    // If current field value not present in options, reset it
    if (!options || options.length === 0) return;
    const found = options.some(
      (opt) => String(getOptionValue(opt)) === String(field?.value ?? "")
    );
    if (!found && field?.value) {
      helpers.setValue("", false);
      helpers.setTouched(false, false);
      if (onChangeExtra) onChangeExtra("");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [options]);

  const baseInputClasses = `
    w-full px-3 py-2 rounded-lg font-medium text-sm
    bg-white text-gray-800
    transition-all duration-150 ease-in-out
    focus:outline-none focus:ring-2
    disabled:bg-gray-100 disabled:text-gray-500 disabled:cursor-not-allowed
  `;

  const normalStateClasses = `
    border border-gray-300 focus:border-primary focus:ring-primary/30
    hover:border-gray-400 shadow-sm
  `;

  const errorStateClasses = `
    border border-red-500 focus:ring-red-400/20 bg-red-50
  `;

  const inputClasses = `
    ${baseInputClasses}
    ${meta.touched && meta.error ? errorStateClasses : normalStateClasses}
    ${className}
  `;

  const getPlaceholder = () => {
    if (placeholder) return placeholder;
    if (as === "select") return `Select ${label ?? name}`;
    return label ?? name;
  };

  return (
    <div className="flex flex-col gap-2 w-full">
      {label && (
        <label
          htmlFor={id}
          className={`text-sm font-semibold text-gray-700 ${
            meta.touched && meta.error ? "text-red-600" : ""
          }`}
        >
          {label}
        </label>
      )}

      {as === "select" ? (
        <div>
          <Field name={name}>
            {({ field: f }: any) => (
              <select
                id={id}
                {...f}
                value={f.value ?? ""}
                disabled={disabled}
                className={`${inputClasses} h-[44px]`}
                onChange={(e) => {
                  const val = e.target.value;
                  helpers.setValue(val, true);
                  helpers.setTouched(true, true);
                  if (onChangeExtra) onChangeExtra(val);
                }}
                aria-invalid={meta.touched && !!meta.error}
              >
                {/* Placeholder option */}
                <option value="">{getPlaceholder()}</option>

                {options && options.length > 0 ? (
                  options.map((opt, idx) => {
                    const val = getOptionValue(opt);
                    const lbl = getOptionLabel(opt);
                    return (
                      <option key={idx} value={val}>
                        {lbl}
                      </option>
                    );
                  })
                ) : (
                  <option value="" disabled>
                    No options available
                  </option>
                )}
              </select>
            )}
          </Field>
        </div>
      ) : (
        <Field
          as={as}
          id={id}
          type={type}
          {...field}
          disabled={disabled}
          placeholder={getPlaceholder()}
          className={`${inputClasses} ${
            as === "textarea" ? "resize-none min-h-[100px]" : "h-[44px]"
          }`}
          rows={as === "textarea" ? 4 : undefined}
        />
      )}

      {meta.touched && meta.error && (
        <div className="flex items-center gap-2 text-red-600 text-sm font-medium bg-red-50 px-3 py-2 rounded-md border border-red-200 mt-1">
          <FiAlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>{meta.error}</span>
        </div>
      )}
    </div>
  );
};

export default CustomSelectField;
