// RoadSafetyIntro.tsx
"use client";

import { SectionWrapper } from "@/components/comman";
import React from "react";

const links = [
    { text: "Road Signs & Markings", href: "#" },
    { text: "Common Causes of Road Crashes", href: "#" },
    { text: "Helping Crash Victims", href: "#" },
    { text: "Road Safety Rules with Fun", href: "#" },
    { text: "Government Policies", href: "#" },
    { text: "10 Road Safety Facts", href: "#" },
];

// List of facts
const roadSafetyFacts = [
    "Road accidents are one of the top 10 causes of death worldwide.",
    "Wearing a seatbelt reduces fatal injury risk by 45%.",
    "Helmets reduce head injury deaths by 40%.",
    "Over 1.3 million people die yearly due to road crashes.",
    "Most accidents occur within 25 km of home.",
    "Speeding is a factor in 1 out of every 3 crashes.",
    "Distracted driving kills more people than drunk driving in some countries.",
    "Pedestrians and cyclists form a large % of accident victims.",
    "Children are most vulnerable in road accidents.",
    "Simple habits like using indicators and obeying signals can save thousands of lives.",
];

const RoadSafetyIntro = () => {
    return (
        <>
            <SectionWrapper className="py-8 !border-0 !bg-white">
                <div className="mx-auto flex flex-col md:flex-row items-center gap-8">

                    {/* Left Side Content */}
                    <div className="md:w-1/2 space-y-4">
                        <h1 className="text-3xl font-bold text-transparent bg-gradient-to-r from-primary to-secondary bg-clip-text">
                            Welcome to the Road Safety Guide 🚦
                        </h1>
                        <p className="text-gray-600">
                            Here you’ll find everything you need to know about road safety – from signs and crash causes to safety rules and government policies. Stay safe, ride safe!
                        </p>
                        <ul className="space-y-2">
                            {links.map((link, index) => (
                                <li key={index} className="flex items-center gap-2">
                                    <span>📘</span>
                                    <a href={link.href} className="text-primary underline">
                                        {link.text}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    {/* Right Side Image */}
                    <div className="md:w-1/2 text-center relative ">
                        <img
                            src="/assets/ic_trafficrules/RoadSafetyIntroimg.png"
                            alt="Couple riding a motorcycle safely"
                            className="w-full"
                        />
                    </div>
                </div>
            </SectionWrapper>
            <SectionWrapper className="my-10 !bg-[#EFF6FF]">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-8">

                    {/* Left Side: Hexagonal Icons */}
                    <div className="md:w-1/2 place-items-center">
                        <img src="/assets/ic_trafficrules/tenRoad_tips.png" alt="ten raod safety tipss"  className="w-full h-full max-w-[500px]"/>
                    </div>

                    {/* Right Side: Facts */}
                    <div className="md:w-1/2 place-content-center h-full">
                        <h2 className="text-3xl font-bold text-primary mb-4">
                            10 Road Safety Facts
                        </h2>
                        <p className="text-gray-600 mb-4">
                            Traffic rules don’t have to be boring – they can be followed in fun and creative ways. This makes safety more enjoyable and serious for both kids and adults.
                        </p>
                        <ul className="list-decimal list-inside space-y-2 text-gray-700">
                            {roadSafetyFacts.map((fact, index) => (
                                <li key={index}>{fact}</li>
                            ))}
                        </ul>
                    </div>

                </div>
            </SectionWrapper>
        </>

    );
};

export default RoadSafetyIntro;