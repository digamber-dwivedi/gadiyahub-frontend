import React from "react";

interface PrimaryButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  loading?: boolean;
}

const RippleButton: React.FC<PrimaryButtonProps> = ({
  children,
  className,
  disabled,
  onClick,
  type = "button",
  loading = false,
}) => {
  return (
    <button
      type={type}
      onClick={loading ? undefined : onClick}
      disabled={disabled || loading}
      className={`btn btn-primary btn-md relative inline-flex group overflow-hidden text-white min-w-[120px] ${
        className || ""
      } ${loading ? "pointer-events-none" : ""}`}
    >
      <span className="absolute w-0 h-0 rounded-full bg-white opacity-10 transition-all duration-300 ease-out group-hover:w-full group-hover:h-32" />
      <span className="relative z-10 max-sm:text-xs inline-flex items-center gap-2 ">
        {loading ? (
          <span className="loading loading-spinner loading-sm">
            {" "}
            Loading...
          </span>
        ) : (
          children
        )}
      </span>
    </button>
  );
};

export default RippleButton;
