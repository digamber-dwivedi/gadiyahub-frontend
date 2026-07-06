
import { PrivacyPolicydata } from "@/shared/constants/data/PrivacyPolicyData";
import React from "react";

// Helper component to render content with bullets & line breaks
const SectionContent: React.FC<{ content: string }> = ({ content }) => {
  // Split by newline and trim
  const lines = content.split("\n").map((line) => line.trim());

  const elements: React.ReactNode[] = [];
  let listItems: React.ReactNode[] = [];

  const flushList = () => {
    if (listItems.length) {
      elements.push(
        <ul
          key={`list-${elements.length}`}
          className="list-disc list-inside mt-1"
        >
          {listItems}
        </ul>
      );
      listItems = [];
    }
  };

  lines.forEach((line, index) => {
    if (!line) return; // skip completely empty lines

    // Bullet line (• text or "- text")
    if (line.startsWith("•") || line.startsWith("- ")) {
      const text = line.replace(/^[-•]\s*/, "");
      listItems.push(
        <li key={`li-${index}`} className="text-gray-600 text-sm">
          {text}
        </li>
      );
    } else {
      // Paragraph – first close any open list
      flushList();
      elements.push(
        <p key={`p-${index}`} className="text-gray-600 text-sm mt-1">
          {line}
        </p>
      );
    }
  });

  // Flush any remaining list at the end
  flushList();

  return <>{elements}</>;
};

const PrivacyPolicy: React.FC = () => {
  const [firstWord, ...rest] = PrivacyPolicydata.heading.split(" ");

  return (
    <div className="max-w-6xl border-1 border-gray-200 rounded-lg my-5 mx-auto bg-primary/2 p-6 text-gray-800">
      <div className="prose lg:prose-lg">
        {/* Heading */}
        <div className="text-center mb-6 border-b-2 border-gray-200 pb-6">
          <h2 className="text-lg sm:text-xl lg:text-2xl font-extrabold text-gray-900">
            <span className="text-primary">{firstWord} </span>
            {rest.join(" ")}
          </h2>
          <div className="mt-1 sm:w-36 w-24 h-0.5 mx-auto bg-primary rounded-full" />
        </div>

        {/* Intro */}
        <p className="text-sm">{PrivacyPolicydata.subHeading}</p>

        <p className="text-sm mt-2">{PrivacyPolicydata.preSectionText1}</p>

        <p className="text-sm mt-2">
          {PrivacyPolicydata.preSectionText2.replace(
            PrivacyPolicydata.websiteUrl,
            ""
          )}
          <a
            href={PrivacyPolicydata.websiteUrl}
            className="text-blue-600 underline"
          >
            {PrivacyPolicydata.websiteUrl}
          </a>
          {PrivacyPolicydata.mobileSite}
        </p>

        {/* Sections */}
        {PrivacyPolicydata.sections.map((section, idx) => (
          <div key={idx} className="mt-4">
            <h2 className="text-md font-semibold pb-1 text-primary">
              - {section.title}
            </h2>
            <SectionContent content={section.content} />
          </div>
        ))}

        {/* Final note */}
        <div className="p-4 mt-6 border-l-4 border-blue-500 bg-blue-100 text-blue-900">
          <strong>{PrivacyPolicydata.finalNote}</strong>{" "}
          <p className="text-sm inline-block">
            {PrivacyPolicydata.finalNoteDes}
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
