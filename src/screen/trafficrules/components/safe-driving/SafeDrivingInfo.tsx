import { SectionWrapper } from '@/components/comman'
import React from 'react'

const SafeDrivingInfo = () => {
    const links = [
    { text: "Getting a Driving License", href: "#" },
    { text: "Knowing Common Mistakes", href: "#" },
    { text: "Driving in Difficult Conditions", href: "#" },
    { text: "Avoid Drunk Driving", href: "#" },
    { text: "Lane Driving Tips", href: "#" },
    { text: "Qualities of a Good Driver", href: "#" },
];
  return (
    <>
            <SectionWrapper className="py-8 !border-0 !bg-white">
                <div className="mx-auto flex flex-col md:flex-row items-center gap-8">

                    {/* Left Side Content */}
                    <div className="md:w-1/2 space-y-4">
                        <h1 className="text-3xl font-bold text-transparent bg-gradient-to-r from-primary to-secondary bg-clip-text">
                            🚦 Road Safety & Driving Guide
                        </h1>
                        <p className="text-gray-600">
                           Driving is not just about reaching your destination — it’s about reaching there safely. This guide helps you understand road rules, avoid mistakes, and become a responsible driver.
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
    </>
  )
}

export default SafeDrivingInfo