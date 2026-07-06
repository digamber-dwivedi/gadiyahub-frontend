import React from "react";
type SectionTitleProps = {
  tag?: "h1" | "h2" | "h3" | "h4";
  text: string;
  highlightedText?: string;
  alignment?: "left" | "center" | "right";
  size?: string;
  className?: string;
  mb?: string;
  subText?: string;
  subTextClassName?: string;
};

const SectionTitle: React.FC<SectionTitleProps> = ({
  tag = "h2",
  text,
  highlightedText,
  alignment = "center",
  size = "clamp(1.5rem, 5vw, 2.5rem)",
  className = "",
  mb = "mb-6",
  subText,
  subTextClassName = "text-gray-600 mt-2 max-w-2xl mx-auto px-4",
}) => {
  const Tag = tag;

  return (
    <div className={`text-${alignment} ${mb}`}>
      <Tag
        className={`text-[${size}] font-bold text-gray-900 text-${alignment} ${className}`}
      >
        {highlightedText ? (
          <>
            {text.split(highlightedText)[0]}
            <span className="text-primary">{highlightedText}</span>
            {text.split(highlightedText)[1]}
          </>
        ) : (
          text
        )}
      </Tag>
      {subText && <p className={subTextClassName}>{subText}</p>}
    </div>
  );
};

export default SectionTitle;
