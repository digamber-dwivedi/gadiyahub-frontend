"use client";
import React, { useEffect, useRef, useState } from "react";
import GuideHeader from "./components/GuideHeader";
import BrandPerformance from "./components/BrandPerformance";
import CarBuyingFlexibility from "./components/CarBuyingFlexibility";
import NewCarChecklist from "./components/NewCarChecklist";
import DrivingTips from "./components/DrivingTips";
import VinInfo from "./components/VinInfo";
import TestDriveGuide from "./components/TestDriveGuide";
import ResellValue from "./components/ResellValue";
import CarChecklist from "./components/CarChecklist";
import ScratchCheck from "./components/ScratchCheck";
import BudgetGuide from "./components/BudgetGuide";
import FamilySize from "./components/FamilySize";
import FuelChoice from "./components/FuelChoice";
import CarSafetyRatings from "./components/CarSafetyRatings";
import ManufacturingDateCheck from "./components/ManufacturingDateCheck";
import GroundClearanceGuide from "./components/GroundClearanceGuide";
import FinalConclusion from "./components/FinalConclusion";

// Sections array
const sections = [
  { id: "guide", component: <GuideHeader /> },
  { id: "brands", component: <BrandPerformance /> },
  { id: "flexibility", component: <CarBuyingFlexibility /> },
  { id: "test-drive", component: <TestDriveGuide /> },
  { id: "vin", component: <VinInfo /> },
  { id: "resale", component: <ResellValue /> },
  { id: "Identify", component: <ScratchCheck /> },
  { id: "checklist", component: <CarChecklist /> },
  { id: "budget", component: <BudgetGuide /> },
  //   { id: "income", component: <EmiCalculator /> },
  { id: "family-size", component: <FamilySize /> },
  { id: "fuel", component: <FuelChoice /> },
  { id: "bncap", component: <CarSafetyRatings /> },
  { id: "manufacturing", component: <ManufacturingDateCheck /> },
  { id: "ground-clearance", component: <GroundClearanceGuide /> },
  { id: "delivery-day", component: <NewCarChecklist /> },
  { id: "driving-tips", component: <DrivingTips /> },
  { id: "conclusion", component: <FinalConclusion /> },
];

const Main = () => {
  const [visibleSections, setVisibleSections] = useState<string[]>(["guide"]);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);

  const handleScroll = () => {
    const windowHeight = window.innerHeight;
    sectionRefs.current.forEach((section, idx) => {
      if (!section) return;
      const rect = section.getBoundingClientRect();
      if (rect.top < windowHeight * 0.8) {
        const id = sections[idx].id;
        if (!visibleSections.includes(id)) {
          setVisibleSections((prev) => [...prev, id]);
        }
      }
    });
  };

  useEffect(() => {
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [visibleSections]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.substring(1);
      if (!hash) return;

      // If section not visible yet, load it
      if (!visibleSections.includes(hash)) {
        setVisibleSections((prev) => [...prev, hash]);
      }

      // Wait for render, then scroll
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 300);
    };
    window.addEventListener("hashchange", handleHashChange);
    handleHashChange(); // run on initial load if hash exists

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, [visibleSections]);

  return (
    <div className="space-y-16">
      {sections.map((section, idx) => (
        <div
          id={section.id}
          key={section.id}
          ref={(el) => {
            sectionRefs.current[idx] = el;
          }}
          className={`transition-opacity duration-700 ease-in-out ${
            visibleSections.includes(section.id) ? "opacity-100" : "opacity-0"
          }`}
        >
          {visibleSections.includes(section.id) ? (
            section.component
          ) : (
            <div className="h-96 flex items-center justify-center text-gray-400">
              Loading...
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Main;
