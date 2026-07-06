"use client";

import React, { useState } from "react";
import { RxCross2 } from "react-icons/rx";
import FilterSidebar from "@/components/ui/collase/FilterCollapse";
import UsedFilterHeader from "./components/UsedFilterHeader";
import CarList from "./components/CarList";

const UsedFilter = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // ✅ Static dummy cars
  const cars = new Array(12).fill(null).map((_, i) => ({
    id: `${i + 1}`,
    image: "/new-car.png",
    title: "Honda City",
    price: 8.5,
    year: "2021",
    kms: "10,000 Kms",
    fuel: "Petrol",
    owner: "1st Owner",
    address: "Hoodi, Bangalore",
    userId: "123",
    rcNumber: "DL01AB1234",
  }));

  return (
    <div className="min-h-screen bg-base-100 text-base-content relative">
      <div className="flex flex-col xl:flex-row relative">
        {/* Overlay */}
        {isSidebarOpen && (
          <div
            className="fixed inset-0 bg-black/30 z-30 xl:hidden"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div
          className={`fixed top-0 max-xl:z-50 right-0 h-full bg-white shadow-lg transform transition-transform duration-300 ease-in-out sm:w-100 w-75 ${
            isSidebarOpen ? "translate-x-0" : "translate-x-120"
          } xl:sticky xl:translate-x-0 xl:w-1/4`}
        >
          {/* Close Button */}
          <div className="xl:hidden flex justify-end absolute -left-10 top-3">
            <button
              onClick={() => setIsSidebarOpen(false)}
              className="btn bg-white border border-primary text-black btn-sm"
            >
              <RxCross2 />
            </button>
          </div>

          {/* ✅ Static Sidebar (no logic) */}
          <FilterSidebar
            filters={[]} // empty for now
            isNewVehicle={false}
            onSelectionChange={() => {}}
            defaultSelected={{}}
            priceRangeLimits={[0, 10000]}
            kmRangeLimits={[0, 10000]}
            yearRangeLimits={[2000, 2026]}
          />
        </div>

        {/* Main Content */}
        <div className="w-full xl:w-3/4">
          <UsedFilterHeader onFilterClick={() => setIsSidebarOpen(true)} />

          {/* ✅ Only Car Cards */}
          <CarList cars={cars} />
        </div>
      </div>
    </div>
  );
};

export default UsedFilter;
