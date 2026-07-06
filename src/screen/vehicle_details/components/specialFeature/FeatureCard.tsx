import React from "react";
import { CardLazyImage } from "@/components/comman";
import { SpecialFeature } from "@/types";
type FeatureCardProps = {
  item: SpecialFeature;
};
const FeatureCard: React.FC<FeatureCardProps> = ({ item }) => {
  return (
    <div
      key={item.key}
      className="group w-full bg-white border border-gray-200 rounded-2xl shadow hover:shadow-lg transition-all duration-300 overflow-hidden my-2"
    >
      <div className="relative w-full overflow-hidden ">
        <CardLazyImage
          src={item.imagePath || ""}
          responsiveSizes="(max-width: 640px) 100px, (max-width: 1024px) 150px, (max-width: 1440px) 150px, 150px"
          alt={item.key}
          className="w-full h-full object-cover rounded-t-2xl group-hover:scale-105 transition-transform duration-300 !bg-[#e0e0e0] border-b"
        />
      </div>
      <div className="px-3 py-2 h-[55px] flex items-center justify-center">
        <p className="text-sm font-semibold text-center text-gray-800 line-clamp-2">
          {item.value || item.key}
        </p>
      </div>
    </div>
  );
};
export default FeatureCard;