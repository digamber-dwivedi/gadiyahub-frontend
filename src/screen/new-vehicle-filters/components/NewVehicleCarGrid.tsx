import React from "react";
import { CarGridProps } from "../type";
import NewVehicleCard from "./NewVehicleCard";

const NewVehicleCarGrid: React.FC<CarGridProps> = ({ cars }) => {
  const visibleCars = cars || [];

  if (!visibleCars.length) return null;

  return (
    <section className="mb-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {visibleCars.map((car) => (
          <NewVehicleCard
            key={car.id}
            id={car.id}
            name={car.name}
            minPrice={car.minPrice || 0}
            maxPrice={car.maxPrice || 0}
            imagePath={car.imagePath || ""}
            milage={car.milage || 0}
            cc={car.cc || 0}
            totalVariants={car.totalVariants || 1}
            emi_StartFrom={car.emi_StartFrom }
          />
        ))}
      </div>
    </section>
  );
};

export default NewVehicleCarGrid;
