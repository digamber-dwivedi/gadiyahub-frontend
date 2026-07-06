"use client";

import UnderLineTabs from "@/components/ui/tabs/UnderLineTabs";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

type VehicleCategory = "popular" | "upcoming";

interface Vehicle {
  id: string;
  name: string;
  price: string;
  image: string;
  category: VehicleCategory;
  link: string;
}

const categoryTabs = [
  { label: "Popular", value: "popular" },
  { label: "Upcoming", value: "upcoming" },
];

const vehicles: Vehicle[] = [
  {
    id: "1",
    name: "Tata Punch",
    price: "Rs.5.60 - 10.55 Lakh*",
    image: "/assets/images/compare_vehicle_img.png",
    category: "popular",
    link: "/cars/tata-punch",
  },
  {
    id: "2",
    name: "Tata Curvv",
    price: "Expected Rs.10.50 Lakh*",
    image: "/assets/images/compare_vehicle_img.png",
    category: "upcoming",
    link: "/cars/tata-curvv",
  },
  {
    id: "3",
    name: "Tata Punch",
    price: "Rs.5.60 - 10.55 Lakh*",
    image: "/assets/images/compare_vehicle_img.png",
    category: "popular",
    link: "/cars/tata-punch",
  },
  {
    id: "4",
    name: "Tata Curvv",
    price: "Expected Rs.10.50 Lakh*",
    image: "/assets/images/compare_vehicle_img.png",
    category: "upcoming",
    link: "/cars/tata-curvv",
  },
  {
    id: "5",
    name: "Tata Punch",
    price: "Rs.5.60 - 10.55 Lakh*",
    image: "/assets/images/compare_vehicle_img.png",
    category: "popular",
    link: "/cars/tata-punch",
  },
  {
    id: "6",
    name: "Tata Curvv",
    price: "Expected Rs.10.50 Lakh*",
    image: "/assets/images/compare_vehicle_img.png",
    category: "upcoming",
    link: "/cars/tata-curvv",
  },
  {
    id: "7",
    name: "Tata Punch",
    price: "Rs.5.60 - 10.55 Lakh*",
    image: "/assets/images/compare_vehicle_img.png",
    category: "popular",
    link: "/cars/tata-punch",
  },
  {
    id: "8",
    name: "Tata Curvv",
    price: "Expected Rs.10.50 Lakh*",
    image: "/assets/images/compare_vehicle_img.png",
    category: "upcoming",
    link: "/cars/tata-curvv",
  },
];

const TrendingVehicles: React.FC = () => {
  const [activeTab, setActiveTab] = useState<VehicleCategory>("popular");

  const filteredVehicles = vehicles.filter(
    (vehicle) => vehicle.category === activeTab,
  );

  return (
    <section className="lg:bg-white w-full lg:p-[16px_20px] xl:p-[18px_28px] md:drop-shadow-sm max-lg:border-none border border-[#E1E8ED] rounded-xl min-w-[340px]  xl:min-w-[440px]">
      {/* Heading */}
      <h3 className="text-2xl sm:text-3xl lg:text-xl font-semibold leading-[150%] pb-3 sm:pb-5">
        Trending Tata cars
      </h3>

      {/* Tabs */}
      <UnderLineTabs
        tabs={categoryTabs}
        activeTab={activeTab}
        onChange={(value) => setActiveTab(value as VehicleCategory)}
      />

      {/* Vehicle List */}
      <div className="max-lg:pb-2">
        <div className="mt-4 lg:h-[360px] flex flex-row gap-4 lg:gap-3 lg:flex-col overflow-x-auto lg:overflow-y-auto no-scrollbar">
          {filteredVehicles.map((vehicle) => (
            <Link key={vehicle.id} href={vehicle.link}>
              <div className="w-full max-lg:min-w-[320px] bg-[#EEF2F8]  flex max-lg:flex-col lg:items-center gap-5 md:gap-6 lg:gap-2 xl:gap-7 p-3 cursor-pointer rounded-lg hover:bg-[#e4ebf3] transition">
                <Image
                  src={vehicle.image}
                  alt={vehicle.name}
                  width={136}
                  height={64}
                  className="object-cover lg:object-contain hidden lg:block"
                />
                <Image
                  src={vehicle.image}
                  alt={vehicle.name}
                  width={300}
                  height={200}
                  className="object-cover lg:object-contain block lg:hidden"
                />

                <div>
                  <p className="text-[#828C97] font-medium">{vehicle.name}</p>
                  <h5 className="font-semibold leading-[150%]">
                    {vehicle.price}
                  </h5>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingVehicles;
