import React from "react";
import type { DealerSectionHeaderProps } from "../types/Dealerstype";

const DealerSectionHeader: React.FC<DealerSectionHeaderProps> = ({
  title,
  description,
}) => {
  return (
    <div>
      <h2 className="text-xl md:text-2xl font-semibold leading-[140%]">
        {title}
      </h2>
      <p className="text-sm sm:text-base text-[#6C6354] leading-[140%] pt-2">
        {description}
      </p>
    </div>
  );
};

export default DealerSectionHeader;
