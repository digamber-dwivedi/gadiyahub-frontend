"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams, usePathname } from "next/navigation";

export type Tab = {
  label: string;
  value: string;
  count?: number;
};

type Props = {
  tabs: Tab[];
  size?: "btn-xs" | "btn-sm" | "btn-md" | "btn-lg";
  activeVariant?: string;
  inactiveVariant?: string;
};

export default function BtnTabs({
  tabs,
  size = "btn-md",
  activeVariant = "btn-primary",
  inactiveVariant = "btn-outline btn-ghost border-[#E8EEF5]",
}: Props) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // agar URL me tab nahi hai to first tab active karo
  const activeTab = searchParams.get("tab") || tabs[0]?.value;

  // useEffect(() => {
  //   if (!searchParams.get("tab") && tabs.length > 0) {
  //     const params = new URLSearchParams(searchParams.toString());
  //     params.set("tab", tabs[0].value);

  //     router.replace(`${pathname}?${params.toString()}`);
  //   }
  // }, [searchParams, tabs, router, pathname]);

  const handleClick = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    params.set("tab", value);

    router.push(`${pathname}?${params.toString()}`);
  };

  return (
    <div className="flex gap-3 sm:gap-4 overflow-x-auto whitespace-nowrap no-scrollbar py-2">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.value;

        return (
          <button
            key={tab.value}
            type="button"
            onClick={() => handleClick(tab.value)}
            className={`btn ${size} rounded-lg no-animation flex-shrink-0 ${
              isActive ? activeVariant : inactiveVariant
            }`}
          >
            {tab.label}
            {tab.count != null && tab.count > 0 && (
              <span className="badge badge-sm badge-ghost ml-1">
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
