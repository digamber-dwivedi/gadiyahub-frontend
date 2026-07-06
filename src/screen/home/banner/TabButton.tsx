// components/BannerWithForm/TabButton.tsx
import { TabButtonProps } from "@/shared/types";
import React from "react";

const TabButton: React.FC<TabButtonProps> = ({ label, isActive, onClick }) => (
  <button
    className={`btn btn-outline btn-primary rounded-lg px-0 w-[32%] transition-all duration-300 ${
      isActive ? "btn-active bg-primary text-white shadow-md scale-105" : ""
    }`}
    onClick={onClick}
  >
    {label}
  </button>
);

export default TabButton;
