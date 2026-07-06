import React from "react";
import { ColorBadgeProps } from "./type";

const ColorBadge: React.FC<ColorBadgeProps> = ({ colorCode }) => {
  return (
    <div
      className="absolute top-2 right-2 w-9 h-9 rounded-full border border-white shadow-md flex items-center justify-center"
      style={{ backgroundColor: colorCode }}
    />
  );
};
export default ColorBadge;