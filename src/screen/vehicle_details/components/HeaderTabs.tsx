"use client";

import DropDown from "@/screen/model-detailsV2/model-main-page/DropDown";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import {
  MdDirectionsCar,
  MdCurrencyRupee,
  MdTune,
  MdCompareArrows,
  MdImage,
  MdColorLens,
  MdDashboard,
  MdRateReview,
} from "react-icons/md";
import { FaAngleDown } from "react-icons/fa";

type TabType = {
  name: string;
  route: string;
  icon: React.ReactNode;
};

const dropdownItemsMap: Record<string, string> = {
  "expert-insights": "Expert Insights",
  "images?tab=view360": "360 View",
  "emi-calculate": "EMI Calc",
  "dealers-list": "Dealers",
};

export default function HeaderTabs() {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [showDropdown, setShowDropdown] = useState(false);
  const [selectedDropdown, setSelectedDropdown] = useState("");
  const [dropdownPos, setDropdownPos] = useState({ top: 0, left: 0 });

  const dropdownRef = useRef<HTMLDivElement>(null);
  const moreBtnRef = useRef<HTMLButtonElement>(null);
  const tabsContainerRef = useRef<HTMLDivElement>(null);
  const activeTabRef = useRef<HTMLDivElement>(null);

  const segments = pathname.split("/");
  const category = segments[1] || "";
  const model = segments[2] || "";

  const currentTab =
    segments[3] === "images" && searchParams.get("tab") === "colors"
      ? "images?tab=colors"
      : segments[3] === "images" && searchParams.get("tab") === "view360"
        ? "images?tab=view360"
        : segments[3] || "";

  const basePath = category && model ? `/${category}/${model}` : pathname;

  const formatName = (slug?: string) =>
    slug
      ?.split("-")
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");

  const dropdownRoutes = [
    "expert-insights",
    "images?tab=view360",
    "emi-calculate",
    "dealers-list",
    "#faqs",
  ];

  const isDropdownItemActive = dropdownRoutes.some((route) => {
    if (route.startsWith("#")) return false;
    return route === currentTab;
  });

  const tabs: TabType[] = [
    {
      name: formatName(model) || "Overview",
      route: "",
      icon: <MdDirectionsCar size={16} />,
    },
    { name: "Price", route: "price", icon: <MdCurrencyRupee size={16} /> },
    {
      name: "Specification",
      route: "specification",
      icon: <MdTune size={16} />,
    },
    {
      name: "Compare",
      route: "#compare",
      icon: <MdCompareArrows size={16} />,
    },
    { name: "Image", route: "images", icon: <MdImage size={16} /> },
    { name: "Colour", route: "colours", icon: <MdColorLens size={16} /> },
    { name: "Varients", route: "variants", icon: <MdDashboard size={16} /> },
    {
      name: "User Review",
      route: "user-review",
      icon: <MdRateReview size={16} />,
    },
  ];

  const getHref = (route: string) => {
    if (route === "") return basePath;
    if (route.startsWith("/")) return route;
    if (route.startsWith("#")) return `${basePath}${route}`;
    return `${basePath}/${route}`;
  };

  const isActive = (route: string) => {
    if (route === "") return currentTab === "";
    return route === currentTab;
  };

  const handleMoreClick = () => {
    if (!showDropdown && moreBtnRef.current) {
      const rect = moreBtnRef.current.getBoundingClientRect();
      const dropdownWidth = 260;

      let left = rect.right - dropdownWidth;
      if (left < 8) left = 8;

      setDropdownPos({
        top: rect.bottom + 6,
        left,
      });
    }
    setShowDropdown(!showDropdown);
  };

  // Set selectedDropdown from URL on mount + route change
  useEffect(() => {
    const matchedLabel = dropdownItemsMap[currentTab];
    if (matchedLabel) {
      setSelectedDropdown(matchedLabel);
    } else {
      setSelectedDropdown("");
    }
  }, [currentTab]);

  // Scroll active tab into view
  useEffect(() => {
    if (activeTabRef.current && tabsContainerRef.current) {
      const container = tabsContainerRef.current;
      const activeEl = activeTabRef.current;

      const containerRect = container.getBoundingClientRect();
      const activeRect = activeEl.getBoundingClientRect();

      const isOutLeft = activeRect.left < containerRect.left;
      const isOutRight = activeRect.right > containerRect.right;

      if (isOutLeft || isOutRight) {
        const scrollLeft =
          activeEl.offsetLeft -
          container.offsetWidth / 2 +
          activeEl.offsetWidth / 2;

        container.scrollTo({ left: scrollLeft, behavior: "smooth" });
      }
    }
  }, [currentTab, pathname, searchParams]);

  // Click outside to close
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        moreBtnRef.current &&
        !moreBtnRef.current.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close dropdown on scroll/resize
  useEffect(() => {
    if (!showDropdown) return;

    const handleClose = () => setShowDropdown(false);
    window.addEventListener("scroll", handleClose, true);
    window.addEventListener("resize", handleClose);
    return () => {
      window.removeEventListener("scroll", handleClose, true);
      window.removeEventListener("resize", handleClose);
    };
  }, [showDropdown]);

  return (
    <div className="w-full bg-white sticky top-0 mt-3 z-40 border-b border-gray-200">
      <div className="max-w-7xl px-4">
        <div
          ref={tabsContainerRef}
          className="flex overflow-x-auto no-scrollbar items-center space-x-7 max-sm:space-x-5"
        >
          {tabs.map((tab) => {
            const active = isActive(tab.route);

            return (
              <div
                key={tab.name}
                className="shrink-0"
                ref={active ? activeTabRef : undefined}
              >
                <Link
                  href={getHref(tab.route)}
                  className={`flex items-center justify-center px-1 sm:py-2.5 py-2  text-[15px] max-sm:text-sm whitespace-nowrap
                    border-b-[3px] transition-all duration-200
                    ${
                      active
                        ? "text-primary border-b-primary font-[500]"
                        : "text-gray-600 border-b-transparent font-medium  hover:text-primary hover:border-b-primary"
                    }`}
                >
                  {tab.name}
                </Link>
              </div>
            );
          })}

          {/* More button */}
          <div className="shrink-0 relative">
            <button
              ref={moreBtnRef}
              onClick={handleMoreClick}
              className={`px-1 py-2.5   text-[15px] max-sm:text-sm whitespace-nowrap
                border-b-[3px] transition-all duration-200
                ${
                  showDropdown || isDropdownItemActive
                    ? "text-primary border-b-primary font-[500]"
                    : "text-gray-600 border-b-transparent font-[500] hover:text-primary hover:border-b-primary"
                }`}
            >
              <span className="flex items-center justify-center whitespace-nowrap cursor-pointer">
                More
                <FaAngleDown
                  className={`ml-0.5 transition-transform duration-200 ${
                    showDropdown ? "rotate-180" : ""
                  }`}
                />
              </span>
            </button>

            {/* Selected label — absolute, no layout shift */}
            {selectedDropdown && (
              <span
                className="absolute bottom-1 left-1/2 -translate-x-1/2 text-[9px] text-gray-500 font-medium
                           whitespace-nowrap pointer-events-none"
              >
                {selectedDropdown}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Dropdown */}
      {showDropdown && (
        <div
          ref={dropdownRef}
          className="fixed z-50 w-[260px] shadow-lg bg-white rounded-md border-[2px] border-gray-100 overflow-hidden"
          style={{
            top: `${dropdownPos.top}px`,
            left: `${dropdownPos.left}px`,
          }}
        >
          <DropDown
            basePath={basePath}
            currentTab={currentTab}
            onSelect={(label) => {
              setSelectedDropdown(label);
              setShowDropdown(false);
            }}
          />
        </div>
      )}
    </div>
  );
}
