"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { SectionWrapper } from "@/components/comman";

const points = [
    "Crash Test (Front, Side, Rear)",
    "Adult Safety (Driver/Passenger Protection)",
    "Child Safety (ISOFIX, Seat Belt, Airbags)",
    "Safety Features (ABS, ESC, 6 Airbags, etc.)",
    "Body Strength (No Cabin Intrusion)",
    "Pedestrian Safety",
    "Follow International Standards",
];

export default function CarSafetyRatings() {
    const router = useRouter();

    const handleButtonClick = () => {
        router.push("/new-vehicle-guide/five-star-vehicles");
    };

    return (
        <>
            <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-gray-800 to-gray-300 rounded-full" />
            <SectionWrapper className="bg-white my-6 sm:my-10 rounded-2xl !border-0 px-4 sm:px-6 py-6 sm:py-10">
                <div id="bncap" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 items-start mx-auto">
                    {/* Left Side Content */}
                    <div>
                        <div className="inline-block">
                            <h2 className="text-xl sm:text-2xl md:text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2 sm:mb-4">
                                Bharat NCAP (BNCAP) – Car Safety Ratings
                            </h2>
                            <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-primary to-gray-300 rounded-full" />
                        </div>
                        <p className="text-gray-700 text-sm sm:text-base mb-3 sm:mb-4 leading-relaxed">
                            Bharat NCAP (BNCAP) is the car safety rating program by the
                            Government of India (MoRTH). Vehicles are tested for frontal crash,
                            side crash, and pole impact. Ratings are given from 1 to 5 stars,
                            based on adult and child occupant safety as well as features like
                            airbags, seatbelt reminders, ESC, and ISOFIX. A 5-star rating
                            indicates the vehicle is considered the safest.
                        </p>
                        <ul className="list-disc list-inside text-primary text-sm space-y-1 mb-4 sm:mb-6">
                            {points.map((point, index) => (
                                <li key={index}>
                                    {point}
                                </li>
                            ))}
                        </ul>
                        {/* Button */}
                        <button
                            onClick={handleButtonClick}
                            className="bg-primary text-white px-4 sm:px-6 py-2 sm:py-3 rounded-lg font-semibold text-sm sm:text-base hover:bg-primary/90 transition cursor-pointer"
                        >
                            See 5-Star Rated Vehicles
                        </button>
                    </div>
                    {/* Right Side Image */}
                    <div className="mt-6 md:mt-0 flex justify-center max-md:hidden">
                        <img
                            src="/assets/ic_guide/rating-img.png"
                            alt="Crash Test"
                            className="rounded-xl w-full max-w-md sm:max-w-full"
                        />
                    </div>
                </div>
            </SectionWrapper>
        </>
    );
}
