import React from "react";
import { MdGTranslate } from "react-icons/md";
import { STEPS_CONTENT } from "../constants/rcStepsGuideData";

export default function RcStepsGuide({
  lang,
  setLang,
}: {
  lang: "hi" | "en";
  setLang: (val: "hi" | "en") => void;
}) {
  return (
    <div className="order-2">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold sm:text-base text-sm text-primary">
          {lang === "hi"
            ? "गाड़ियां बेचने का आसान तरीका"
            : "Easy Way to Sell Your Vehicle"}
        </h3>

        <div className="flex items-center gap-2 text-sm">
          <MdGTranslate className="text-xl text-primary" />
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value as "hi" | "en")}
            className="border border-gray-300 bg-white rounded px-2 py-1"
          >
            <option value="hi">हिंदी</option>
            <option value="en">English</option>
          </select>
        </div>
      </div>

      <div className="border-l-4 border-primary pl-4 space-y-4">
        {STEPS_CONTENT[lang].map((step, i) => (
          <div key={i} className="relative">
            <div className="absolute -left-[28px] top-1 w-5 h-5 bg-primary rounded-full border-4 border-white shadow"></div>
            <div className="border-b bg-white sm:p-4 p-2 text-sm whitespace-pre-line">
              <b className="text-primary">{step.title}</b>
              <br />
              {step.content}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
