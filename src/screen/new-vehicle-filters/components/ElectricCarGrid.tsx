"use client";

import React from "react";
import { CarGridProps } from "../../electric-vehicle-filter/type";
import ElectricCard from "./ElectricCard";

const ElectricCarGrid: React.FC<CarGridProps> = ({ cars, fullRowsOnly }) => {
  const visibleCars = fullRowsOnly
    ? cars.slice(0, Math.floor(cars.length / 3) * 3)
    : cars;

  if (!visibleCars.length) return null;

  return (
    <section className="mb-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visibleCars.map((car, index) => (
          <ElectricCard
            key={`${car.id}-${index}`}
            id={car.id}
            categoryName={car.categoryName}
            slug={car.slug}
            name={car.name}
            minPrice={car.minPrice || 0}
            maxPrice={car.maxPrice || 0}
            imagePath={car.imagePath || ""}
            milage={Number(car.milage) || 0}
            cc={Number(car.cc) || 0}
            totalVariants={car.totalVariants || 1}
            emi_StartFrom={car.emi_StartFrom}
          />
        ))}
      </div>
    </section>
  );
};

export default ElectricCarGrid;
