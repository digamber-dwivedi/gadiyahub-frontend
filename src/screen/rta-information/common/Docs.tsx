import React from "react";
import { DocsProps } from "../type";
import { SectionWrapper } from "@/components/comman";

const Docs: React.FC<DocsProps> = ({
  title,
  description,
  sections,
  image1,
  image2,
  image3,
}) => {
  return (
    <SectionWrapper className=" mx-auto bg-[linear-gradient(180deg,_#FBFCFF_0%,_#E5F0FF_100%)] space-y-6 rounded-2xl">
      {/* Title */}
      <div className="text-center space-y-2">
        <h2 className="text-lg md:text-xl lg:text-2xl xl:text-3xl font-bold text-primary">
          {title}
        </h2>
        <p className="text-gray-600 max-md:text-sm">{description}</p>
      </div>

      {/* Timeline */}
      <div className="relative before:absolute before:left-[49.8%] before:top-0 before:h-full before:w-1 before:bg-blue-300 rounded-2xl">
        {sections.map((section, index) => {
          const isLeft = index % 2 === 0;
          return (
            <div key={index} className="relative max-md:mb-6 mb-2 last:mb-0">
              <div
                className={`flex flex-col max-md:gap-4 md:flex-row items-center ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                {/* Content */}
                <div className="md:w-1/2 p-3 md:p-4 max-md:bg-white rounded-xl">
                  <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-primary">
                    {section.heading}
                  </h3>
                  <p className="max-md:text-sm my-2">{section.subHeading}</p>
                  <ul className="list-disc list-inside mt-2 space-y-1 max-md:text-sm">
                    {section.items.map((item, idx) => (
                      <li key={idx}>
                        <span className="font-bold text-primary">
                          {item.label}:{" "}
                        </span>
                        {item.value || "Details here"}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Dot */}
                <div className="flex justify-center items-center w-10 h-10 bg-primary text-white rounded-full border-4 border-white z-10"></div>

                {/* Image */}
                <div className="md:w-1/2 md:p-4 place-items-center">
                  <img
                    src={index === 0 ? image1 : index === 1 ? image2 : image3}
                    alt="Section image"
                    className="w-full max-w-[500px]"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
};

export default Docs;
