"use client";

import { SectionWrapper } from "@/components/comman";
import { quickTips, testDriveSections } from "../constants/TestDrivePageData";

const TestDrive = () => {
  return (
    <main className="bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary to-secondary text-white py-6 sm:py-14 md:py-16 rounded-b-3xl shadow-md text-center px-3 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold mb-3">
            🚘 New Car Test Drive
          </h1>
          <p className="text-sm sm:text-base md:text-lg opacity-90 mb-4">
            Complete Guide for First-Time Buyers
          </p>
          <div className="inline-block bg-white/25 px-3 py-1 sm:px-4 sm:py-2 rounded-full font-semibold text-sm sm:text-base shadow-sm">
            Experience the car in real conditions before you buy
          </div>
        </div>
      </header>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 py-6 sm:py-10 md:py-12 space-y-6 sm:space-y-8">
        {testDriveSections.map((sec, idx) => (
          <SectionWrapper
            key={idx}
            className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 p-5 sm:p-6 md:p-8"
          >
            {/* Title Row */}
            <div className="flex items-center mb-3 sm:mb-4">
              <div className="bg-secondary text-white w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-full mr-3 sm:mr-4 text-lg sm:text-xl">
                <sec.icon />
              </div>
              <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-primary leading-tight">
                {sec.title}
              </h2>
            </div>

            {/* Content Variations */}
            {sec.content?.map((text, i) => (
              <p
                key={i}
                className={`text-sm sm:text-base text-gray-700 leading-relaxed ${
                  i === 1 ? "mt-2 font-medium" : ""
                }`}
                dangerouslySetInnerHTML={{ __html: text }}
              />
            ))}

            {sec.list && (
              <ul className="list-disc ml-5 sm:ml-6 space-y-1 sm:space-y-2 text-sm sm:text-base text-gray-700">
                {sec.list.map((li, i) => (
                  <li key={i} dangerouslySetInnerHTML={{ __html: li }} />
                ))}
              </ul>
            )}

            {sec.note && (
              <p
                className={`mt-2 text-sm sm:text-base ${
                  sec.noteClass || "text-gray-700"
                }`}
              >
                {sec.note}
              </p>
            )}

            {sec.steps && (
              <ol className="list-decimal ml-5 sm:ml-6 space-y-1 sm:space-y-2 text-sm sm:text-base text-gray-700">
                {sec.steps.map((li, i) => (
                  <li key={i} dangerouslySetInnerHTML={{ __html: li }} />
                ))}
              </ol>
            )}

            {sec.subsections?.map((sub, i) => (
              <div key={i} className="mt-4">
                <h3 className="text-base sm:text-lg font-semibold mt-2 text-gray-800">
                  {sub.heading}
                </h3>
                <ul className="list-disc ml-5 sm:ml-6 space-y-1 text-sm sm:text-base text-gray-700">
                  {sub.points.map((p, j) => (
                    <li key={j}>{p}</li>
                  ))}
                </ul>
              </div>
            ))}

            {sec.faqs && (
              <div className="space-y-3 sm:space-y-4 mt-3">
                {sec.faqs.map((f, i) => (
                  <div
                    key={i}
                    className="bg-gray-50 p-3 sm:p-4 rounded-lg border border-gray-100"
                  >
                    <p className="font-semibold text-primary text-sm sm:text-base">
                      {f.q}
                    </p>
                    <p className="text-gray-700 text-sm sm:text-base">{f.a}</p>
                  </div>
                ))}
              </div>
            )}
          </SectionWrapper>
        ))}

        {/* Quick Tips */}
        <SectionWrapper className="bg-gradient-to-r from-secondary to-primary text-white rounded-2xl p-6 sm:p-8 md:p-10 shadow-lg">
          <h2 className="text-xl sm:text-2xl font-semibold text-center mb-5 sm:mb-6">
            ✅ Quick Test Drive Checklist
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {quickTips.map((tip, i) => (
              <div
                key={i}
                className="bg-white/20 p-3 sm:p-4 rounded-xl text-center flex flex-col items-center justify-center backdrop-blur-sm transition hover:bg-white/30"
              >
                <tip.icon className="text-2xl sm:text-3xl mb-2" />
                <p className="text-xs sm:text-sm font-medium leading-snug">
                  {tip.text}
                </p>
              </div>
            ))}
          </div>
        </SectionWrapper>
      </div>
    </main>
  );
};

export default TestDrive;
