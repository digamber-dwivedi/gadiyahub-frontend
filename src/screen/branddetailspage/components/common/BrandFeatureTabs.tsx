import React from "react";
import type { BrandFeatureTabsProps } from "../../types/brandType";

const BrandFeatureTabs: React.FC<BrandFeatureTabsProps> = ({
  tabs,
  activeTab,
  onTabChange,
}) => {
  return (
    <div className="flex items-center gap-3 sm:gap-4 overflow-x-scroll no-scrollbar whitespace-nowrap">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onTabChange(tab.id)}
          className={`rounded-full py-1.5 px-4 sm:px-5 xl:px-8  text-sm text-center transition-colors duration-300 hover:bg-primary hover:text-white cursor-pointer ${
            activeTab === tab.id
              ? "bg-primary text-white"
              : "bg-[#F5F3F3] text-black"
          }`}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
};

export default BrandFeatureTabs;
