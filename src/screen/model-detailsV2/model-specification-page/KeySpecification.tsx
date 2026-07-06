import React from "react";

type SpecItem = {
  label: string;
  value: string;
};

type KeySpecificationProps = {
  data?: SpecItem[];
  name?: string;
};

const KeySpecification: React.FC<KeySpecificationProps> = ({ data, name }) => {
  const specData: SpecItem[] = data || [];

  return (
    <section className="p-4  border border-gray-50 bg-white rounded-xl shadow-sm flex flex-col gap-3 md:gap-4 w-full">
      <h2 className="text-lg md:text-2xl font-bold leading-[150%] truncate">
        Key Specifications of <span className="text-primary">{name}</span>
      </h2>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-3  gap-x-6 xl:gap-x-10 ">
        {specData.map((item, index) => (
          <li
            key={index}
            className="border-b border-[#E1E8ED] pb-1 lg:pb-2 text-xs sm:text-sm text-[#6C6354] flex justify-between items-center"
          >
            {item.label}{" "}
            <span className="text-black text-sm sm:text-base font-medium sm:font-normal">
              {item.value}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default KeySpecification;
