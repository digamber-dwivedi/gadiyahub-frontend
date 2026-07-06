import React from "react";

interface SectionWrapperProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({
  children,
  className = "",
  style = {},
}) => {
  return (
    <div
      className={`w-full my-4 px-2 sm:px-2 lg:px-4 sm:py-4 py-3 ${className}`}
      style={style}
    >
      {children}
    </div>
  );
};

export default SectionWrapper;
