import { SectionWrapper } from "@/components/comman";
import { HPInfoProps } from "../type";

export default function HPInfo({
  title,
  introPoints,
  whenRequiredPoints,
  whenRequiredHeading = "🔹 When Required & Why?",
  images,
}: HPInfoProps) {
  return (
    <SectionWrapper className="!bg-white !border-0 flex flex-col md:flex-row gap-8 items-center">
      <div className="flex-1">
        <h2 className="text-lg md:text-xl lg:text-3xl font-bold text-transparent items-center gap-2 bg-gradient-to-r from-primary to-secondary bg-clip-text inline-flex">
          🚗 {title}
        </h2>

        {/* Intro Section */}
        <div className="mt-4">
          <h3 className="text-primary font-semibold">🔹 Introduction</h3>
          <ul className="list-disc ml-6 mt-2 space-y-2 text-gray-700 max-lg:text-sm">
            {introPoints.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>

        {/* When Required Section */}
        <div className="mt-4">
          <h3 className="text-primary font-semibold">{whenRequiredHeading}</h3>
          <ul className="list-disc ml-6 mt-2 space-y-2 text-gray-700 max-lg:text-sm">
            {whenRequiredPoints.map((point, index) => (
              <li key={index}>{point}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Side Image */}
      <div className="flex-1 flex justify-center max-lg:hidden">
        {images[0]?.url && (
          <img
            src={images[0]?.url}
            alt="Section illustration"
            className="rounded-2xl w-full"
          />
        )}
      </div>
    </SectionWrapper>
  );
}
