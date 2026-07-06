import React from "react";
import { SectionWrapper } from "@/components/comman";
import { loanSections } from "../constants/loanInfoSection";

const LoanInfoSection = () => {
  return (
    <SectionWrapper className="rounded-2xl px-2 lg:px-6 xl:px-8">
      {/* Heading */}
      <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-center bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
        Loan Apply Karne Se Pehle - Basic Jaankari
      </h1>
      <p className="text-center text-gray-800 text-sm sm:text-base mb-4 md:mb-8">
        Get your dream vehicle faster by submitting the right documents and
        following these practical loan tips.
      </p>

      {/* Main layout - stacked on mobile, grid on md+ */}
      <div className="flex flex-col md:grid md:grid-cols-2 gap-4 lg:gap-6">
        {loanSections.map((section, idx) => (
          <div
            key={idx}
            className="p-3 md:p-4 lg:p-5 flex flex-col justify-between gap-4 border border-gray-300 rounded-xl shadow-sm"
          >
            {/* Section title and intro */}
            <div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-semibold mb-2 text-primary">
                {section.title} Loan Guide
              </h2>
              <h3 className="font-semibold text-sm sm:text-base mb-1">
                (Introduction)
              </h3>
              <p className="text-gray-800 text-sm sm:text-base sm:mb-4">
                {section.intro}
              </p>
            </div>

            {/* Document list */}
            <div>
              <h4 className="font-semibold text-sm sm:text-base md:text-lg mb-2 pt-4 border-t border-gray-300">
                Document Required For Loan
              </h4>
              <ul className="list-decimal list-inside text-gray-700 text-sm sm:text-base space-y-2">
                {section.documents.map((doc, docIdx) => (
                  <li key={docIdx}>
                    {doc.label && <strong>{doc.label}</strong>}
                    {Array.isArray(doc.value) ? (
                      <ul className="list-disc list-inside ml-4 mt-1">
                        {doc.value.map((item, subIdx) => (
                          <li key={subIdx}>{item}</li>
                        ))}
                      </ul>
                    ) : (
                      <span> {doc.value}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Tips box */}
            <div className="bg-[linear-gradient(339.33deg,_#034BDA_-10.93%,_#33A8FF_73.55%)] p-4 sm:p-5 md:p-6 rounded-2xl shadow hover:-translate-y-1 hover:shadow-md transition-transform">
              <h4 className="font-semibold text-white text-sm sm:text-base md:text-lg mb-3">
                Important Tips for {section.title} Loan:
              </h4>
              <ul className="list-disc list-inside text-white text-sm sm:text-sm space-y-2">
                {section.tips.map((tip, tIdx) => (
                  <li key={tIdx}>{tip}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default LoanInfoSection;
