import React from "react";

const PageHeading = ({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) => {
  return (
    <>
      <h1 className="sm:text-2xl text-xl font-bold bg-gradient-to-r from-[#6366F1] to-[#EC4899] bg-clip-text text-transparent">
        {title}
      </h1>
      {subtitle && (
        <p className="sm:text-[15px] text-sm font-medium text-[#6C6354]">
          {subtitle}
        </p>
      )}
    </>
  );
};

export default PageHeading;
