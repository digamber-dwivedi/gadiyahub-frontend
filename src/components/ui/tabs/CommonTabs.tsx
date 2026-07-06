"use client";
import React from "react";

type TabItem = {
  label: string;
  value: string;
};

type CommonTabsProps = {
  tabs: TabItem[];
  activeTab: string;
  onChange: (value: string) => void;
};

const CommonTabs: React.FC<CommonTabsProps> = ({
  tabs,
  activeTab,
  onChange,
}) => {
  return (
    <div className="flex gap-4 xl:gap-5 items-center flex-wrap px-3">
      {tabs.map((tab) => (
        <label
          key={tab.value}
          onClick={() => onChange(tab.value)}
          className="flex items-center gap-2 cursor-pointer"
        >
          {/* Radio UI */}
          <div
            className={`w-4 h-4  rounded-full border-2 flex items-center justify-center 
  ${activeTab === tab.value ? "border-primary" : "border-gray-400"}`}
          >
            {activeTab === tab.value && (
              <div className="w-2 h-2  bg-primary rounded-full"></div>
            )}
          </div>

          {/* Label */}
          <span className="text-sm  font-medium text-primary">{tab.label}</span>
        </label>
      ))}
    </div>
  );
};

export default CommonTabs;
