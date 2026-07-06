"use client";
import React, { useRef } from "react";

interface TabsHeaderProps {
  labels: string[];
  activeIndex: number;
  onTabClick: (index: number) => void;
  className?: string;
  loading?: boolean;
}

const TabsHeader: React.FC<TabsHeaderProps> = ({
  labels,
  activeIndex,
  onTabClick,
  className = "",
  loading = false,
}) => {
  const skeletonCount = 5;
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const handleTabClick = (index: number) => {
    onTabClick(index);

    // Scroll the clicked tab into view
    const tab = tabRefs.current[index];
    if (tab) {
      tab.scrollIntoView({
        behavior: "smooth",
        inline: "center", // You can also try "nearest" or "start"
        block: "nearest",
      });
    }
  };

  return (
    <div
      className={`w-full  overflow-x-auto whitespace-nowrap no-scrollbar ${className}`}
    >
      <div className="flex gap-4 py-1 mb-2 ms-1">
        {loading
          ? [...Array(skeletonCount)].map((_, i) => (
              <div
                key={`skeleton-${i}`}
                className="h-10 min-w-[150px] rounded-md bg-gray-300 animate-pulse"
              />
            ))
          : labels.map((label, index) => (
              <button
                key={index}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }} // ✅ returns void
                onClick={() => handleTabClick(index)}
                className={`btn btn-outline border-0 border-b btn-primary sm:btn-md btn-sm max-sm:!text-sm transition-all duration-300 min-w-[100px] ease-in-out relative overflow-hidden
                ${activeIndex === index ? "bg-primary text-white shadow-md scale-105" : ""}
              `}
              >
                {label}
              </button>
            ))}
      </div>
    </div>
  );
};

export default TabsHeader;
