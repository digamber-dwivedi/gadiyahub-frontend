"use client";
import { SectionWrapper } from "@/components/comman";
import React from "react";
import { checks } from "../constants/ScratchCheck";

const ScratchCheck = () => {
    return (
        <>
            <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-gray-800 to-gray-300 rounded-full" />
            <div className=" inline-block  sm:hidden">
                <h2 className="text-center text-lg md:text-xl lg:text-2xl xl:text-3xl font-semibold sm:mb-6 mb-2 md:mb-12 mt-2 sm:mt-5 text-transparent bg-gradient-to-r from-primary to-secondary bg-clip-text">
                    How to Identify Scratches, Dents, and Touch-Ups
                </h2>
                <hr className="!my-0 border-0 h-[2px] bg-gradient-to-r from-gray-300 via-primary to-gray-300 rounded-full" />
            </div>
            <SectionWrapper className="relative !bg-gradient-to-r from-primary to-[#003960] overflow-hidden rounded-2xl">
                <div id="Identify" />
                {/* Background Ellipses */}
                <div className="absolute top-10 left-10 w-72 h-72 bg-blue-800 rounded-full opacity-20 blur-3xl"></div>
                <div className="absolute bottom-10 right-10 w-96 h-96 bg-blue-400 rounded-full opacity-20 blur-3xl"></div>
                <div className="relative mx-auto text-center">
                    {/* Heading */}
                    <div className=" relative">
                        <h2 className="text-white max-sm:hidden text-lg md:text-xl lg:text-2xl xl:text-3xl font-semibold sm:mb-6 mb-2 md:mb-12 mt-2 sm:mt-5">
                            How to Identify Scratches, Dents, and Touch-Ups (At Home and in Service)
                        </h2>
                        <span className="absolute -bottom-2 sm:-bottom-3 left-1/2 transform -translate-x-1/2 w-16 sm:w-20 h-1 bg-white rounded"></span>
                    </div>
                    {/* Cards Grid */}
                    <div className="flex sm:flex-wrap sm:justify-center overflow-auto gap-2 sm:gap-6">
                        {checks.map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <div
                                    key={index}
                                    className="bg-[#FFFFFF6E] text-white max-sm:flex-shrink-0 max-sm:max-w-[270px] rounded-none group shadow-md p-5 sm:p-6 w-full sm:w-[45%] lg:w-[30%] sm:max-w-sm transition hover:bg-white hover:text-primary"
                                >
                                    <div className="flex flex-col items-center text-center">
                                        <div className="bg-white/20 rounded-full p-2 sm:p-4 mb-2 sm:mb-4 transition group-hover:bg-primary/10">
                                            <Icon />
                                        </div>
                                        <h3 className="text-sm sm:text-base md:text-lg font-semibold mb-2">{item.title}</h3>
                                        <p className="text-sm">{item.desc}</p>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </SectionWrapper>
        </>
    );
};
export default ScratchCheck;