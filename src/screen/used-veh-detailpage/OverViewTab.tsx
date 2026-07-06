"use client";

import { overviewTabs } from "@/components/mapping/Helper";
import React, { useState } from "react";

const OverViewTab = () => {
  type OverviewTabType = {
    id: string;
    label: string;
  };

  // ✅ active state (first tab default)
  const [activeTab, setActiveTab] = useState<string>(overviewTabs[0]?.id);

  const handleScroll = (id: string) => {
    setActiveTab(id); // ✅ set active
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section className="w-full max-w-[768px] bg-white drop-shadow-[0_4px_8px_rgba(0,0,0,0.2)] rounded-[6px] pt-[12px] sm:pt-[14px] max-sm:px-3 px-4 mx-auto">
      {/* tabs */}
      <ul className="no-scrollbar  flex items-center gap-5 lg:gap-6 overflow-x-scroll whitespace-nowrap">
        {overviewTabs.map((tab: OverviewTabType) => (
          <li
            key={tab.id}
            onClick={() => handleScroll(tab.id)}
            className={`text-xs sm:text-sm font-medium p-[3px] sm:p-[6px] cursor-pointer transition
              ${
                activeTab === tab.id
                  ? "text-primary border-b-[2px] border-primary"
                  : "text-[#828C97] hover:text-primary"
              }`}
          >
            {tab.label}
          </li>
        ))}
      </ul>
    </section>
  );
};

export default OverViewTab;
