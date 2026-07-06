"use client";

import CommonTabs from "@/components/ui/tabs/CommonTabs";
import React, { useEffect, useMemo, useState } from "react";
import { FaChevronDown } from "react-icons/fa";

type FaqItem = {
  question: string;
  answerHtml: string;
};

type Props = {
  faqs: FaqItem[];
  modelName?: string;
};

const NewFaq: React.FC<Props> = ({ faqs = [], modelName }) => {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<"faq" | "additional">("faq");

  const { primaryFaqs, additionalFaqs } = useMemo(() => {
    const primary = faqs.slice(0, 7);
    const additional = faqs.length > 7 ? faqs.slice(7) : [];

    return {
      primaryFaqs: primary,
      additionalFaqs: additional,
    };
  }, [faqs]);

  const tabs = useMemo(() => {
    return [
      { label: "FAQs", value: "faq" },
      ...(additionalFaqs.length > 0
        ? [{ label: "More Questions", value: "additional" }]
        : []),
    ];
  }, [additionalFaqs]);

  useEffect(() => {
    if (additionalFaqs.length === 0) {
      setActiveTab("faq");
    }
  }, [additionalFaqs]);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  const faqData = activeTab === "faq" ? primaryFaqs : additionalFaqs;

  if (!faqs || faqs.length === 0) return null;

  return (
    <section
      id="faqs"
      className="w-full max-w-[1280px] mx-auto px-2 sm:px-4 xl:px-0 "
    >
      <div className="flex flex-col gap-4 md:gap-6">
        {/* Heading */}
        <div className="flex flex-col">
          <div className="flex flex-col">
            <span className="text-xs font-medium text-primary tracking-wide uppercase">
              FAQs
            </span>

            <h2 className="text-lg md:text-xl font-semibold">
              <span className="text-primary">{modelName}</span> Frequently Asked
              Questions
            </h2>
          </div>

          {/* Tabs */}
          {additionalFaqs.length !== 0 && (
            <div className="w-full overflow-x-auto mt-3 sm:mt-4">
              <div className="inline-flex items-center gap-3 p-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.value;

                  return (
                    <button
                      key={tab.value}
                      onClick={() => {
                        setActiveTab(tab.value as "faq" | "additional");
                        setOpenIndex(0);
                      }}
                      className={`relative px-3 md:px-4 py-2 rounded-xl text-[13px] md:text-[14px] font-medium transition-all duration-300 whitespace-nowrap min-w-[80px] text-center
                    ${
                      isActive
                        ? "bg-white text-primary shadow-[0_2px_10px_rgba(15,23,42,0.06)]"
                        : "text-[#64748B] hover:text-[#0F172A]"
                    }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* FAQ List */}
        <div className="flex flex-col gap-4">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`group rounded-lg border transition-all duration-300 overflow-hidden
                ${
                  isOpen
                    ? "bg-white border-[#D7E3F0]"
                    : "bg-[#FCFDFE] border-[#E7EDF3] hover:border-[#D7E3F0]"
                }`}
              >
                {/* Question */}
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full flex items-center justify-between gap-5 text-left px-4 md:px-5 py-2 md:py-3"
                >
                  <h4
                    className={`text-[14px] md:text-[15px] leading-[1.5] font-semibold transition-colors duration-300
                    ${isOpen ? "text-primary" : "text-[#0F172A]"}`}
                  >
                    {item.question}
                  </h4>

                  <div
                    className={`min-w-[30px] min-h-[30px] rounded-full flex items-center justify-center transition-all duration-300
                    ${
                      isOpen
                        ? "bg-primary text-white rotate-180"
                        : "bg-[#F1F5F9] text-[#475569] group-hover:bg-[#E2E8F0]"
                    }`}
                  >
                    <FaChevronDown size={12} />
                  </div>
                </button>

                {/* Answer */}
                <div
                  className={`grid transition-all duration-300 ease-in-out
                  ${
                    isOpen
                      ? "grid-rows-[1fr] opacity-100"
                      : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-5 md:px-7 pb-5 md:pb-6">
                      <div className="w-full h-[1px] bg-[#EEF2F6] mb-5"></div>

                      <div
                        className="text-sm md:text-[15px] leading-7 text-[#475569]
                        [&_p]:mb-4
                        [&_ul]:list-disc
                        [&_ul]:pl-5
                        [&_ul]:space-y-2
                        [&_table]:w-full
                        [&_table]:border
                        [&_table]:border-[#E2E8F0]
                        [&_table]:rounded-lg
                        [&_table]:overflow-hidden
                        [&_th]:bg-[#F8FAFC]
                        [&_td]:border
                        [&_th]:border
                        [&_td]:border-[#E2E8F0]
                        [&_th]:border-[#E2E8F0]
                        [&_td]:p-3
                        [&_th]:p-3"
                        dangerouslySetInnerHTML={{
                          __html: item.answerHtml,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default NewFaq;
