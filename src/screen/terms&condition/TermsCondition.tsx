import { TermsData } from "@/shared/constants/data/TermsData";
import React from "react";

const TermsCondition = () => {
  return (
    <div className="max-w-6xl border-1 border-gray-200 rounded-lg my-5 mx-auto bg-primary/2 p-6 text-gray-800">
      <div className="prose lg:prose-lg">
        {/* Title Section */}
        <div className="text-center mb-6 border-b-2 border-gray-200 pb-6">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-gray-900">
            <span className="text-primary">
              {TermsData.title.split(" ")[0]}
            </span>{" "}
            {TermsData.title.split(" ").slice(1).join(" ")}
          </h2>
          <div className="mt-1 sm:w-36 w-24 h-0.5 mx-auto bg-primary rounded-full"></div>
        </div>

        {/* Intro Paragraphs */}
        <p className="text-sm">{TermsData.intro1}</p>
        <p className="text-sm mt-2">{TermsData.intro2}</p>

        {/* Sections */}
        {TermsData.sections.map((section, sectionIndex) => (
          <div key={sectionIndex}>
            <h2 className="text-md font-semibold mt-4 pb-1 text-primary">
              - {section.title}
            </h2>
            {section.paragraphs.map((para, paraIndex) => (
              <p key={paraIndex} className="text-gray-600 text-sm mt-2">
                {para}
              </p>
            ))}
          </div>
        ))}

        {/* Note */}
        <div className="p-4 mt-6 border-l-4 border-blue-500 bg-blue-100 text-blue-900">
          <strong>Note:</strong>{" "}
          <p className="text-sm inline-block">{TermsData.note}</p>
        </div>
      </div>
    </div>
  );
};

export default TermsCondition;
