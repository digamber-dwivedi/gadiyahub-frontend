import { SectionWrapper } from "@/components/comman";
import React from "react";
import { FaCheckCircle } from "react-icons/fa";

const FinalVerdict = () => {
  return (
    <SectionWrapper className="lg:my-16 !bg-white !border-0">
      <div className="flex justify-center">
        <div className="bg-primary text-white max-w-5xl w-full p-3 md:p-8 rounded-2xl shadow-2xl text-center relative overflow-hidden">
          {/* Decorative Background */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>

          {/* Icon */}
          <div className="flex justify-center mb-2 sm:mb-4">
            <FaCheckCircle className="text-white text-5xl drop-shadow-lg" />
          </div>

          {/* Heading */}
          <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-2 sm:mb-4">Final Verdict</h2>

          {/* Content */}
          <p className="text-sm md:text-base lg:text-lg leading-relaxed font-medium">
            The <span className="font-semibold">BMW G 310 R</span> strikes the
            perfect balance between performance, style, and everyday usability.
            With its aggressive design, reliable engine, premium features, and
            competitive pricing, it stands out as one of the best entry-level
            performance bikes in its segment. Whether you're a city commuter or
            a weekend rider, the G 310 R offers an exciting and comfortable ride
            without compromising on BMW’s legacy of quality and engineering.
          </p>

          {/* Highlight Badge */}
          <div className="mt-6 inline-block bg-white text-red-600 font-semibold p-2 text-sm sm:px-6 sm:py-2 rounded-full shadow-md hover:scale-105 transition">
            Best Choice in Entry-Level Performance Bikes
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};

export default FinalVerdict;
