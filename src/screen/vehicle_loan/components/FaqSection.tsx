"use client";
import React, { useState } from "react";
import { SectionWrapper } from "@/components/comman";
import { FaPlus, FaMinus } from "react-icons/fa";
import { SectionHeading } from "@/components/ui/heading";
import { FaqSectionProps } from "../type";

const FaqSection: React.FC<FaqSectionProps> = ({ faqs }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleFAQ = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <SectionWrapper className="bg-white max-w-5xl my-7 sm:my-10 mx-auto !border-0">
      <SectionHeading
        subtitle="FAQs"
        title="FREQUENTLY ASKED QUESTIONS"
        showUnderline
        align="center"
      />
      <div className="divide-y divide-primary pt-3 px-2 sm:pt-5">
        {faqs.map((faq, idx) => (
          <div key={idx} className="sm:py-5 py-3">
            {/* Question Row */}
            <button
              onClick={() => toggleFAQ(idx)}
              className="flex justify-between w-full text-left items-center focus:outline-none cursor-pointer"
            >
              <span
                className={`font-semibold text-sm sm:text-lg ${
                  activeIndex === idx ? "text-primary" : "text-[#6C6354]"
                }`}
              >
                Q{idx + 1}. {faq.question}
              </span>
              {activeIndex === idx ? (
                <FaMinus className="text-primary" />
              ) : (
                <FaPlus className="text-gray-500" />
              )}
            </button>

            {/* Answer */}
            {activeIndex === idx && (
              <p className="mt-3 text-gray-600 text-sm leading-relaxed">
                {faq.answer}
              </p>
            )}
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default FaqSection;
