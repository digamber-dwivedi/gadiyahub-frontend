import { SectionWrapper } from "@/components/comman";
import { FeeStructureProps } from "../type";
import Image from "next/image";

const FeeStructure: React.FC<FeeStructureProps> = ({
  title,
  items,
  note,
  images,
  isLoading,
}) => {
  return (
    <SectionWrapper className="!bg-[#E9F2FF] md:!py-0 md:!pr-0 rounded-2xl overflow-hidden my-5 sm:my-10">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Left Content */}
        <div className="py-1">
          <h2 className="text-lg md:text-xl lg:text-3xl xl:text-4xl font-bold text-primary mb-6">
            💰 {title}
          </h2>

          <ul className=" space-y-2 lg:space-y-3 text-gray-700">
            {items.map((item, index) => (
              <li key={index} className="max-sm:text-xs max-lg:text-sm">
                {index + 1}. <strong>{item.label}</strong> → {item.description}
              </li>
            ))}
          </ul>

          {note && (
            <p className="mt-3 lg:mt-6 text-sm text-gray-600 flex items-center gap-2">
              ⚡ {note}
            </p>
          )}
        </div>
        {/* Right Image */}
        <div className="flex justify-center max-md:hidden">
          {isLoading ? (
            <div className="w-full min-h-[350px] bg-gray-300 rounded-lg animate-pulse" />
          ) : (
            images[0]?.url && (
              <div className="relative w-full min-h-[350px] rounded-lg overflow-hidden">
                <Image
                  src={images[0].url}
                  alt="Fee Structure"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  loading="lazy"
                />
              </div>
            )
          )}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default FeeStructure;
