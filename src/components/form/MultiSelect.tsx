"use client";

import Select from "react-select";
import { useField } from "formik";

type Option = {
  value: string | number;
  label: string;
};

type Props = {
  name: string;
  label?: string;
  options: Option[];
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  helperText?: string;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  loadingText?: string;
};

const PRIMARY = "#20569c";

const MultiSelect = ({
  name,
  label,
  options,
  placeholder = "Select options",
  required,
  disabled = false,
  helperText,
  size = "md",
  loading = false,
  loadingText = "Loading...",
}: Props) => {
  const [field, meta, helpers] = useField<(string | number)[]>(name);

  const selectedOptions = options.filter((opt) =>
    (field.value || []).includes(opt.value)
  );

  const isError = meta.touched && meta.error;

  /* ======================
      SIZE SYSTEM
  ====================== */
  const sizeConfig = {
    sm: { minHeight: 32, fontSize: "0.75rem", padding: "0 0.3rem" },
    md: { minHeight: 40, fontSize: "0.875rem", padding: "0 0.6rem" },
    lg: { minHeight: 48, fontSize: "1rem", padding: "0 0.8rem" },
  };

  const currentSize = sizeConfig[size];

  /* ======================
      STYLES
  ====================== */
  const customStyles = {
    control: (base: any, state: any) => ({
      ...base,
      minHeight: currentSize.minHeight,
      height: currentSize.minHeight, // ✅ input height fixed
      borderRadius: 6,
      borderColor: isError ? "#ef4444" : state.isFocused ? PRIMARY : "#d1d5db",
      boxShadow: isError
        ? "0 0 0 3px rgba(239,68,68,0.2)"
        : state.isFocused
        ? `0 0 0 4px rgba(32,86,156,0.2)`
        : "none",
      "&:hover": {
        borderColor: isError ? "#ef4444" : PRIMARY,
      },
      backgroundColor: disabled ? "#f3f4f6" : "#ffffff",
      opacity: disabled ? 0.6 : 1,
      cursor: disabled ? "not-allowed" : "text",
      fontSize: currentSize.fontSize,
    }),

    valueContainer: (base: any) => ({
      ...base,
      padding: currentSize.padding,
      fontSize: currentSize.fontSize,
      flexWrap: "nowrap", // ✅ ek hi line
      overflowX: "auto", // ✅ horizontal scroll
      scrollbarWidth: "thin",
    }),

    input: (base: any) => ({
      ...base,
      margin: 0,
      padding: 0,
      fontSize: currentSize.fontSize,
      color: "#1f2933",
      whiteSpace: "nowrap",
    }),

    placeholder: (base: any) => ({
      ...base,
      color: "#9ca3af",
      fontSize: currentSize.fontSize,
      whiteSpace: "nowrap",
    }),

    multiValue: (base: any) => ({
      ...base,
      backgroundColor: "#eaf1f8",
      borderRadius: 6,
      padding: "0 4px",
      flex: "0 0 auto", // ✅ wrap band
    }),

    multiValueLabel: (base: any) => ({
      ...base,
      color: PRIMARY,
      fontWeight: 500,
      fontSize: "0.75rem",
      whiteSpace: "nowrap",
    }),

    multiValueRemove: (base: any) => ({
      ...base,
      color: PRIMARY,
      ":hover": {
        backgroundColor: "#dce8f5",
        color: PRIMARY,
      },
    }),

    menu: (base: any) => ({
      ...base,
      zIndex: 50,
      fontSize: currentSize.fontSize,
    }),

    option: (base: any, state: any) => ({
      ...base,
      fontSize: currentSize.fontSize,
      backgroundColor: state.isSelected
        ? PRIMARY
        : state.isFocused
        ? "#eaf1f8"
        : "white",
      color: state.isSelected ? "white" : "#111827",
      cursor: "pointer",
    }),
  };

  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label
          className={`block text-sm ${
            isError ? "text-red-600" : "text-gray-700"
          }`}
        >
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}

      <Select
        isMulti
        isDisabled={disabled || loading}
        isLoading={loading}
        options={options}
        value={selectedOptions}
        placeholder={loading ? loadingText : placeholder}
        styles={customStyles}
        onChange={(selected) =>
          helpers.setValue(selected.map((opt: any) => opt.value))
        }
      />

      {isError ? (
        <p className="text-xs text-red-600">{meta.error as string}</p>
      ) : helperText ? (
        <p className="text-xs text-gray-500">{helperText}</p>
      ) : null}
    </div>
  );
};

export default MultiSelect;
