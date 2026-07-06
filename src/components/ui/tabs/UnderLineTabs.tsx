"use client";
import React from "react";

type TabItem = {
  label: string;
  value: string;
};

type UnderLineTabsProps = {
  tabs: TabItem[];
  activeTab: string;
  onChange: (value: string) => void;
};

const UnderLineTabs: React.FC<UnderLineTabsProps> = ({
  tabs,
  activeTab,
  onChange,
}) => {
  return (
    <div className="flex gap-3   items-center border-b border-gray-200  overflow-x-scroll no-scrollbar whitespace-nowrap">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.value;

        return (
          <button
            key={tab.value}
            onClick={() => onChange(tab.value)}
            className={`relative pb-1 text-sm   font-medium transition-all px-3 cursor-pointer
              ${
                isActive ? "text-primary" : "text-gray-500 hover:text-primary"
              }`}
          >
            {tab.label}

            {/* Underline */}
            {isActive && (
              <span className="absolute left-0 bottom-0 h-[2px] w-full bg-primary rounded"></span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default UnderLineTabs;
