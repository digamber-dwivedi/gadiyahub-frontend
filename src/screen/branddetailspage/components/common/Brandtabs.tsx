"use client";

import Link from "next/link";
import React, { useState } from "react";

type TabType = {
  id: string;
  label: string;
};

type TabsProps = {
  brandTabs: TabType[];
};

const BrandTabs = ({ brandTabs }: TabsProps) => {
  const [activeTab, setActiveTab] = useState<string>(brandTabs[0]?.id || "");

  const handleScroll = (id: string) => {
    setActiveTab(id);

    const element = document.getElementById(id);

    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <section className="w-full bg-white px-3 sm:px-4 pt-2 sm:pt-3 border-b border-black/20 sticky top-0 z-10 my-6 md:my-10">
      <ul className="flex items-center gap-5 sm:gap-6 overflow-x-auto whitespace-nowrap">
        {brandTabs.map((tab) => (
          <li key={tab.id}>
            <Link
              href={`#${tab.id}`}
              onClick={() => handleScroll(tab.id)}
              className={`cursor-pointer pb-2 font-medium px-2 border-b-2 transition duration-300 inline-block ${
                activeTab === tab.id
                  ? "text-primary border-primary"
                  : "text-gray-500 border-transparent hover:text-primary"
              }`}
            >
              {tab.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default BrandTabs;
