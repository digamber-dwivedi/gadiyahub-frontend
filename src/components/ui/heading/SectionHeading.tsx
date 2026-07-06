import React from "react";

interface SectionHeadingProps {
  subtitle: string;
  title: string;
  align?: "center" | "left";
  showUnderline?: boolean;
  titleAs?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6"; // ✅ make title semantic
  subtitleAs?: "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span"; // ✅ flexible subtitle
}

const SectionHeading: React.FC<SectionHeadingProps> = ({
  subtitle,
  title,
  align = "left",
  showUnderline = false,
  titleAs: TitleTag = "h2", // default = h2
  subtitleAs: SubtitleTag = "p", // default = paragraph
}) => {
  const isCenter = align === "center";

  return (
    <div className={`mb-3 md:mb-5 ${isCenter ? "text-center " : ""}`}>
      <SubtitleTag
        className={`text-sm sm:text-sm font-semibold uppercase tracking-widest ${
          isCenter
            ? "text-gray-700"
            : "text-primary border-l-4 border-primary pl-1 mb-1"
        }`}
      >
        {subtitle}
      </SubtitleTag>

      <TitleTag
        className={`text-base sm:text-xl lg:text-2xl font-extrabold inline bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent `}
      >
        {title}
      </TitleTag>

      {isCenter && showUnderline && (
        <div className="mt-1 sm:w-36 w-24 h-0.5 mx-auto bg-primary rounded-full"></div>
      )}
    </div>
  );
};

export default SectionHeading;
