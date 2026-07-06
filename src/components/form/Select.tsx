import React from "react";
import { useFormikContext } from "formik";

interface SelectOption {
  label: string;
  value: string | number;
}

interface FormikSelectProps {
  name: string;
  label: string;
  options: SelectOption[];
  loading?: boolean;
  disabled?: boolean;
  multiple?: boolean; // ✅ single / multi
  onChange?: (value: any) => void;
}

const Select: React.FC<FormikSelectProps> = ({
  name,
  label,
  options,
  loading = false,
  disabled = false,
  multiple = false,
  onChange,
}) => {
  const { values, setFieldValue } = useFormikContext<any>();

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    if (multiple) {
      const selected = Array.from(e.target.selectedOptions, (opt) => opt.value);
      setFieldValue(name, selected);
      onChange?.(selected);
    } else {
      setFieldValue(name, e.target.value);
      onChange?.(e.target.value);
    }
  };

  return (
    <div className="form-control relative">
      <select
        id={name}
        name={name}
        multiple={multiple}
        value={values[name] || (multiple ? [] : "")}
        onChange={handleChange}
        disabled={loading || disabled}
        className={`
          w-full bg-slate-200 text-slate-700 text-sm
          border border-slate-200 rounded-md px-3 py-2
          transition duration-300 ease
          focus:outline-none focus:border-slate-400
          hover:border-slate-300 shadow-sm focus:shadow
          ${multiple ? "h-36" : "h-11"}
        `}
      >
        {!multiple && (
          <option value="" disabled>
            {loading ? "Loading..." : `Select ${label}`}
          </option>
        )}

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
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
            />
          </svg>
        </div>
      )}

      {multiple && (
        <p className="mt-1 text-xs text-gray-500">
          Hold <b>Ctrl / Cmd</b> to select multiple
        </p>
      )}
    </div>
  );
};

export default Select;
