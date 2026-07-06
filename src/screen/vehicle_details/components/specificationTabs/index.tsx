"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { SectionWrapper } from "@/components/comman";
import { FaCheck, FaTimes } from "react-icons/fa";
import SkeletonRow from "./SkeletonRow";
import type { SpecItem } from "./utils";
import type { SpecificationTabsProps } from "@/types";

type Props = SpecificationTabsProps & { isLoading?: boolean };

const SpecificationTabs: React.FC<Props> = ({
  name = "Vehicle",
  isLoading = false,
  specifications,
}) => {
  // Real data se categories nikaalo, with safe fallback
  const specData = useMemo<Record<string, SpecItem[]>>(
    () => specifications ?? {},
    [specifications],
  );

  const categories = useMemo(() => Object.keys(specData), [specData]);

  const [activeTab, setActiveTab] = useState<string>("");

  // Jab categories load ho jayein to first tab set kar do
  useEffect(() => {
    if (categories.length > 0 && !activeTab) {
      setActiveTab(categories[0]);
    }
  }, [categories, activeTab]);

  const delayRef = useRef<NodeJS.Timeout | null>(null);
  // Programmatic scroll ke time IntersectionObserver ko ignore karne ke liye
  const isProgrammaticScroll = useRef<boolean>(false);

  const setActiveWithDelay = (tab: string) => {
    if (delayRef.current) clearTimeout(delayRef.current);
    delayRef.current = setTimeout(() => {
      setActiveTab(tab);
    }, 200);
  };

  const handleTabClick = (cat: string) => {
    // Turant active kar do, delay nahi
    if (delayRef.current) clearTimeout(delayRef.current);
    setActiveTab(cat);

    const scrollContainer = document.getElementById("spec-table-scroll");
    const section = document.getElementById(`section-${cat}`);

    if (scrollContainer && section) {
      // Sticky thead ki height nikaalo taaki section heading uske peeche chhupe nahi
      const thead = scrollContainer.querySelector("thead");
      const theadHeight = thead?.getBoundingClientRect().height ?? 0;

      // Section ka offset container ke relative
      const containerTop = scrollContainer.getBoundingClientRect().top;
      const sectionTop = section.getBoundingClientRect().top;
      const offset = sectionTop - containerTop + scrollContainer.scrollTop;

      // Programmatic scroll flag on karo
      isProgrammaticScroll.current = true;

      scrollContainer.scrollTo({
        top: offset - theadHeight,
        behavior: "smooth",
      });

      // Smooth scroll khatam hone tak flag rakho
      setTimeout(() => {
        isProgrammaticScroll.current = false;
      }, 600);
    }
  };

  useEffect(() => {
    if (categories.length === 0) return;

    const scrollContainer = document.getElementById("spec-table-scroll");

    const handleScroll = () => {
      if (!scrollContainer || isProgrammaticScroll.current) return;
      const { scrollTop, scrollHeight, clientHeight } = scrollContainer;

      if (scrollTop < 10) {
        setActiveWithDelay(categories[0]);
        return;
      }
      if (scrollTop + clientHeight >= scrollHeight - 10) {
        setActiveWithDelay(categories[categories.length - 1]);
        return;
      }
    };

    scrollContainer?.addEventListener("scroll", handleScroll);

    const observer = new IntersectionObserver(
      (entries) => {
        if (isProgrammaticScroll.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id.replace("section-", "");
            setActiveWithDelay(id);
          }
        });
      },
      {
        root: scrollContainer,
        rootMargin: "-40% 0px -50% 0px",
        threshold: 0,
      },
    );

    categories.forEach((cat) => {
      const el = document.getElementById(`section-${cat}`);
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      scrollContainer?.removeEventListener("scroll", handleScroll);
      if (delayRef.current) clearTimeout(delayRef.current);
    };
  }, [categories]);

  // Value render karne ke liye helper
  const renderValue = (value: string) => {
    const trimmed = value?.trim();
    if (trimmed === "Yes") {
      return (
        <span className="inline-flex items-center text-green-600 font-bold">
          <FaCheck className="mr-1" />
        </span>
      );
    }
    if (trimmed === "No") {
      return (
        <span className="inline-flex items-center text-red-600 font-bold">
          <FaTimes className="mr-1" />
        </span>
      );
    }
    return trimmed || "-";
  };

  return (
    <SectionWrapper className="sm:!p-5  bg-white rounded-xl shadow-sm">
      <h2 className="sm:text-2xl text-lg font-bold mb-4">
        <span className="text-primary">{isLoading ? "Loading..." : name}</span>{" "}
        Specifications
      </h2>

      {/* Tabs */}
      {!isLoading && categories.length > 0 && (
        <div className="flex overflow-auto gap-2 sm:gap-3 mb-4 no-scrollbar">
          {categories.map((cat) => {
            const isActive = activeTab === cat;
            return (
              <button
                key={cat}
                onClick={() => handleTabClick(cat)}
                className={`px-4 py-2 text-[12px] font-bold rounded-md transition-all duration-300 whitespace-nowrap cursor-pointer
                  ${
                    isActive
                      ? "bg-primary text-white shadow-md"
                      : "bg-gray-100 text-gray-600 hover:bg-primary hover:text-white hover:shadow"
                  }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      )}

      {/* Table */}
      <div
        id="spec-table-scroll"
        className="max-h-[500px] overflow-auto no-scrollbar"
      >
        <table className="min-w-full text-sm text-gray-600 table-fixed">
          <thead className="text-left bg-gray-100 text-primary uppercase tracking-wide sticky top-0 z-10">
            <tr>
              <th className="w-1/2 px-4 py-3 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent border-b border-r border-gray-200 font-semibold">
                Specification
              </th>
              <th className="w-1/2 px-4 py-3 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent border-b border-gray-200 font-semibold text-right">
                Value
              </th>
            </tr>
          </thead>

          <tbody>
            {isLoading ? (
              Array.from({ length: 8 }).map((_, i) => <SkeletonRow key={i} />)
            ) : categories.length === 0 ? (
              <tr>
                <td
                  colSpan={2}
                  className="text-center py-6 text-gray-500 italic"
                >
                  No specifications available
                </td>
              </tr>
            ) : (
              categories.map((cat) => {
                const items = specData[cat] ?? [];
                return (
                  <React.Fragment key={cat}>
                    <tr id={`section-${cat}`}>
                      <td
                        colSpan={2}
                        className="bg-gray-200 text-gray-800 font-bold px-4 py-2"
                      >
                        {cat}
                      </td>
                    </tr>

                    {items.map(({ subAttributeName, value }, idx) => (
                      <tr
                        key={`${cat}-${subAttributeName}-${idx}`}
                        className="hover:bg-gray-50 transition"
                      >
                        <td className="w-1/2 max-sm:text-xs p-2 px-3 sm:px-4 sm:py-3 border-b border-r border-gray-200 font-medium text-gray-700">
                          {subAttributeName}
                        </td>
                        <td className="w-1/2 max-sm:text-xs p-2 px-3 sm:px-4 sm:py-3 border-b border-gray-200 text-black font-medium text-right">
                          {renderValue(value)}
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </SectionWrapper>
  );
};

export default SpecificationTabs;
