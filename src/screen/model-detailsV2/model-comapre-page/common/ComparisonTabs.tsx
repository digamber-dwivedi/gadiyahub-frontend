"use client";

import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { BtnTabsProps } from "../types/highlights";

export default function ComparisonTabs({
  tabs,
  activeBgColor = "bg-primary",
  inactiveBgColor = "bg-transparent",
  activeTextColor = "text-white",
  inactiveTextColor = "text-black",
  activeBorderColor = "border-primary",
  inactiveBorderColor = "border-[#E8EEF5]",
}: BtnTabsProps) {
  const searchParams = useSearchParams();
  const router = useRouter();

  const defaultTab = tabs[0]?.value;
  const [activeTab, setActiveTab] = useState(
    searchParams.get("tab") || defaultTab,
  );

  //  Sync with URL
  useEffect(() => {
    const tabFromUrl = searchParams.get("tab");
    if (tabFromUrl) {
      setActiveTab(tabFromUrl);
    }
  }, [searchParams]);

  //  Scroll based active tab change
  useEffect(() => {
    const sections = tabs
      .map((tab) => document.querySelector(tab.value))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        let foundActive = false;

        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            foundActive = true;
            const id = `#${entry.target.id}`;
            setActiveTab(id);
            router.replace(`?tab=${id}`, { scroll: false });
          }
        });

        // FIX: if no section visible → reset to first tab
        if (!foundActive && window.scrollY < 100) {
          setActiveTab(defaultTab);
          router.replace(`?tab=${defaultTab}`, { scroll: false });
        }
      },
      { threshold: 0.6 },
    );

    sections.forEach((section) => observer.observe(section as Element));

    return () => observer.disconnect();
  }, [tabs, router, defaultTab]);

  return (
    <div className="flex gap-3 sm:gap-5 overflow-x-auto whitespace-nowrap no-scrollbar scroll-smooth sticky top-[45px] z-50 bg-white py-2">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.value;

        return (
          <Link
            key={tab.value}
            href={`?tab=${tab.value}`}
            onClick={() => setActiveTab(tab.value)}
            className={`
              px-4 rounded-[6px] sm:rounded-lg font-medium border cursor-pointer 
              transition-all duration-300 text-sm h-[35px]
              flex-shrink-0 flex items-center
              
              ${isActive ? activeBgColor : inactiveBgColor}
              ${isActive ? activeTextColor : inactiveTextColor}
              ${isActive ? activeBorderColor : inactiveBorderColor}
            `}
          >
            {tab.label}
            {tab.count ? ` (${tab.count})` : ""}
          </Link>
        );
      })}
    </div>
  );
}
