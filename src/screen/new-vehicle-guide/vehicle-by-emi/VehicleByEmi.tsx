"use client";
import { CardLazyImage, CustomSwiper, SectionWrapper } from "@/components/comman";
import { formatPrice } from "@/shared/utils/FormatPrice";
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { BsSpeedometer2 } from "react-icons/bs";
import { PiEngine, PiCurrencyInrBold } from "react-icons/pi";
import { FaCalculator, FaChartLine, FaLightbulb } from "react-icons/fa";
import { IoMdTrendingUp } from "react-icons/io";

// Vehicle type
interface Vehicle {
    id: number;
    name: string;
    price: number;
    image: string;
    mileage: string;
    transmission: string;
    fuelType?: string;
}

const vehicles: Vehicle[] = [
    { id: 1, name: "Maruti Grand Vitara", price: 1322786, image: "/assets/vehicle1.png", mileage: "21.1 km/l", transmission: "Automatic", fuelType: "Petrol" },
    { id: 2, name: "Hyundai Creta", price: 1500000, image: "/assets/vehicle2.png", mileage: "17.9 km/l", transmission: "Manual", fuelType: "Diesel" },
    { id: 3, name: "Tata Harrier", price: 1800000, image: "/assets/vehicle3.png", mileage: "16.8 km/l", transmission: "Automatic", fuelType: "Diesel" },
    { id: 4, name: "Kia Seltos", price: 1600000, image: "/assets/vehicle4.png", mileage: "18.0 km/l", transmission: "Manual", fuelType: "Petrol" },
    { id: 5, name: "Honda City", price: 1200000, image: "/assets/vehicle5.png", mileage: "17.8 km/l", transmission: "CVT", fuelType: "Petrol" },
    { id: 6, name: "Toyota Innova", price: 2500000, image: "/assets/vehicle6.png", mileage: "15.1 km/l", transmission: "Automatic", fuelType: "Diesel" },
];

// 🔹 Vehicle Card (responsive)
const VehicleCard: React.FC<{ vehicle: Vehicle; emiAmount?: number }> = ({ vehicle, emiAmount }) => {
    const calculatedEMI = vehicle.price / 60;
    return (
        <div className="group relative bg-white rounded-xl shadow-md transition-all duration-300 overflow-hidden border border-gray-100 hover:shadow-lg sm:max-w-[90%] mx-auto">
            <div className="absolute top-3 right-3 z-10">
                <span className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-2 py-1 rounded-full text-[10px] font-semibold shadow">
                    {vehicle.fuelType}
                </span>
            </div>

            <Link href="#">
                <div className="relative overflow-hidden">
                    <div className="w-full h-36 sm:h-44 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
                        <CardLazyImage
                            src={vehicle.image}
                            alt={vehicle.name}
                            className="group-hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                </div>

                <div className="p-3 sm:p-4">
                    <h3 className="font-semibold text-base sm:text-lg text-gray-900 mb-1 line-clamp-1 group-hover:text-primary transition-colors">
                        {vehicle.name}
                    </h3>

                    <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center text-lg sm:text-xl font-bold text-gray-900">
                            <PiCurrencyInrBold className="text-base sm:text-lg" />
                            {formatPrice(vehicle.price)}
                        </div>
                        {emiAmount && (
                            <div className="text-xs sm:text-sm bg-blue-50 text-blue-700 px-2 py-1 rounded-md font-medium">
                                ₹{Math.round(calculatedEMI).toLocaleString("en-IN")}/mo
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-2 gap-2 sm:gap-3 text-xs sm:text-sm text-gray-600">
                        <div className="flex items-center space-x-1 sm:space-x-2 bg-gray-50 p-2 rounded-lg">
                            <BsSpeedometer2 className="text-blue-500" />
                            <span>{vehicle.mileage}</span>
                        </div>
                        <div className="flex items-center space-x-1 sm:space-x-2 bg-gray-50 p-2 rounded-lg">
                            <PiEngine className="text-purple-500" />
                            <span>{vehicle.transmission}</span>
                        </div>
                    </div>
                </div>
            </Link>
        </div>
    );
};

const VehicleByEmi: React.FC = () => {
    const [salary, setSalary] = useState<number | "">("");
    const [percentage, setPercentage] = useState<number>(30);
    const [emiBudget, setEmiBudget] = useState<number | null>(null);
    const [filteredVehicles, setFilteredVehicles] = useState<Vehicle[]>([]);
    const [isCalculated, setIsCalculated] = useState<boolean>(false);
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const calculateEmi = async () => {
        if (salary === "") return;
        setIsLoading(true);
        await new Promise(resolve => setTimeout(resolve, 800));

        const monthlySalary = Number(salary);
        const investableIncome = (monthlySalary * percentage) / 100;
        const filtered = vehicles.filter(v => v.price / 60 <= investableIncome);

        setEmiBudget(investableIncome);
        setFilteredVehicles(filtered);
        setIsCalculated(true);
        setIsLoading(false);
    };

    useEffect(() => {
        if (isCalculated) setIsCalculated(false);
    }, [salary, percentage]);

    const formatCurrency = (amount: number) =>
        new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(amount);

    return (
        <SectionWrapper className="!my-0">
            <div className="mx-auto px-3 sm:px-4">
                {/* Calculator Card */}
                <div className="relative bg-gradient-to-br from-white via-blue-50/40 to-purple-50/40 rounded-2xl overflow-hidden border border-blue-100/60 mb-6 p-4 sm:p-6">
                    <div className="text-center mb-6 sm:mb-8">
                        <h2 className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2 sm:mb-3">
                            Find Your Perfect Vehicle
                        </h2>
                        <p className="text-gray-600 text-sm sm:text-lg max-w-2xl mx-auto">
                            Enter your monthly salary & adjust investment % to discover vehicles matching your budget
                        </p>
                    </div>

                    {/* Inputs */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 items-end mb-6">
                        {/* Salary */}
                        <div className="space-y-2 sm:space-y-4">
                            <label className="font-semibold text-gray-700 text-xs sm:text-sm uppercase tracking-wide flex items-center">
                                <FaChartLine className="mr-2 text-blue-500" /> Monthly Salary
                            </label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 text-lg">
                                    <PiCurrencyInrBold />
                                </span>
                                <input
                                    type="number"
                                    value={salary}
                                    onChange={(e) => setSalary(e.target.value ? Number(e.target.value) : "")}
                                    className="w-full border-2 border-gray-200 rounded-xl p-3 sm:p-4 pl-10 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none text-base sm:text-lg font-medium bg-white/80"
                                    placeholder="50,000"
                                    min="0"
                                />
                            </div>
                        </div>

                        {/* Percentage Slider */}
                        <div className="space-y-3 sm:space-y-5">
                            <div className="flex justify-between items-center">
                                <label className="font-semibold text-gray-700 text-xs sm:text-sm uppercase tracking-wide flex items-center">
                                    <IoMdTrendingUp className="mr-2 text-purple-500" /> Investment %
                                </label>
                                <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 sm:px-4 sm:py-2 rounded-full text-xs sm:text-sm font-bold">
                                    {percentage}%
                                </span>
                            </div>
                            <input
                                type="range"
                                min={10}
                                max={80}
                                value={percentage}
                                onChange={(e) => setPercentage(Number(e.target.value))}
                                className="w-full h-2 sm:h-3 bg-gradient-to-r from-blue-200 via-blue-400 to-purple-400 rounded-full appearance-none cursor-pointer"
                            />
                        </div>

                        {/* Button */}
                        <div>
                            <button
                                onClick={calculateEmi}
                                disabled={!salary || isLoading}
                                className={`w-full py-3 sm:py-5 rounded-xl font-bold text-base sm:text-lg transition-all duration-300 flex items-center justify-center space-x-2 ${salary && !isLoading
                                    ? "bg-gradient-to-r from-primary to-secondary text-white shadow-md"
                                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                                    }`}
                            >
                                {isLoading ? (
                                    <>
                                        <div className="w-4 h-4 sm:w-5 sm:h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        <span>Calculating...</span>
                                    </>
                                ) : (
                                    <>
                                        <FaCalculator />
                                        <span>{isCalculated ? "Update" : "Calculate EMI"}</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Results */}
                {isCalculated ? (
                    <div className="text-center mb-6">
                        <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-2">
                            Vehicles Within Your Budget
                        </h3>
                        <p className="text-gray-600 text-sm sm:text-lg">
                            Monthly EMI Budget:{" "}
                            <span className="font-bold text-green-600">
                                ₹{emiBudget ? formatCurrency(emiBudget) : "0"}/month
                            </span>
                        </p>
                    </div>
                ) : (
                    <div className="text-center mb-8">
                        <h3 className="text-xl sm:text-3xl font-bold text-gray-800 mb-2">
                            Explore Available Vehicles
                        </h3>
                        <p className="text-gray-600 text-sm sm:text-lg">
                            Enter your monthly salary above to get personalized vehicle recommendations
                        </p>
                    </div>
                )}

                {/* Swiper */}
                <CustomSwiper
                    data={isCalculated ? filteredVehicles.length ? filteredVehicles : vehicles : vehicles}
                    navigation={true}
                    renderSlide={(vehicle: Vehicle) => <VehicleCard vehicle={vehicle} emiAmount={emiBudget || 0} />}
                />
            </div>
            {/* 6 Year EMI Section */}
            <div className="mt-8">
                <div className="text-start mb-2">
                    <h3 className="text-lg sm:text-2xl font-bold text-primary mb-1">
                        6 Year EMI Vehicles
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-lg mb-4 max-w-2xl">
                        Enter your monthly salary above to see personalized vehicle recommendations for 6-year EMI
                    </p>
                </div>

                <CustomSwiper
                    data={vehicles}
                    navigation={true}
                    renderSlide={(vehicle: Vehicle) => <VehicleCard vehicle={vehicle} />}
                />
            </div>

            {/* 7 Year EMI Section */}
            <div className="mt-8">
                <div className="text-start mb-2">
                    <h3 className="text-lg sm:text-2xl font-bold text-primary mb-1">
                        7 Year EMI Vehicles
                    </h3>
                    <p className="text-gray-600 text-sm sm:text-lg mb-4 max-w-2xl">
                        Enter your monthly salary above to see personalized vehicle recommendations for 7-year EMI
                    </p>
                </div>

                <CustomSwiper
                    data={vehicles}
                    navigation={true}
                    renderSlide={(vehicle: Vehicle) => <VehicleCard vehicle={vehicle} />}
                />
            </div>

        </SectionWrapper>
    );
};

export default VehicleByEmi;
