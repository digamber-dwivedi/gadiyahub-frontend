import React from "react";
import { Check } from "lucide-react";

type FeatureItem = {
  label: string;
  available: boolean;
};

type KeyFeaturesProps = {
  data?: FeatureItem[];
  name?: string;
};

const KeyFeatures: React.FC<KeyFeaturesProps> = ({ data, name }) => {
  const featureData: FeatureItem[] = data || [];

  return (
    <section className="p-4 border border-gray-50  bg-white rounded-xl shadow-sm flex flex-col gap-3 md:gap-4 w-full">
      <h2 className="text-lg md:text-2xl font-bold leading-[150%] truncate">
        Key Features of <span className="text-primary">{name}</span>
      </h2>

      <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-3 gap-x-6 xl:gap-x-10 ">
        {featureData.map((item, index) => (
          <li
            key={index}
            className="border-b border-[#E1E8ED] pb-1 lg:pb-2 text-sm sm:text-base font-medium sm:font-normal  flex justify-between items-center"
          >
            {item.label}
            <span className="text-green-600 text-base">
              {item.available && <Check size={18} strokeWidth={3} />}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default KeyFeatures;
