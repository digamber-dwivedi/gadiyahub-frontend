"use client";

import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateFormFields, setStep } from "@/redux/slices/sellVehicleSlice";
import PageHeading from "../components/ui/PageHeading";
import AppImage from "@/components/comman/AppImage";
import { lookupsApi } from "@/api-client/used-vehicle";

type Category = {
  id: string;
  name: string;
  imagePath: string;
};

const SelectCategory = () => {
  const dispatch = useDispatch();

  const category = useSelector(
    (state: any) => state.sellVehicle.formFields?.category,
  );

  const { data, isLoading } = lookupsApi.categoryAuth({}); 

  const handleSelect = (cat: Category) => {
    if (category?.id === cat.id) {
      dispatch(setStep(2));
      return;
    }

    dispatch(
      updateFormFields({
        category: {
          id: cat.id,
          name: cat.name,
        },
      }),
    );
    dispatch(setStep(2));
  };

  return (
    <div>
      <PageHeading title={"Select Vehicle Type"} subtitle="Choose the right category below to list your vehicle quickly and easily."/>
   
      <div className="grid sm:grid-cols-3 lg:grid-cols-4  grid-cols-2 gap-2.5 sm:gap-5 mt-6">
        {isLoading
          ? Array.from({ length: 8 }).map((_, idx) => (
              <div
                key={idx}
                className="animate-pulse bg-gray-200 border border-gray-200 rounded-2xl p-2 max-sm:py-3 sm:h-[180px] h-[160px]"
              />
            ))
          : data?.data?.map((cat: Category) => {
              const selected = category?.id === cat.id;

              return (
                <div
                  key={cat.id}
                  onClick={() => handleSelect(cat)}
                  className={`
                    cursor-pointer sm:rounded-2xl rounded-xl sm:p-4 p-2 max-sm:py-3 bg-white  transition-all duration-300
                    flex flex-col items-center justify-center sm:h-[190px] h-[160px]

                    ${
                      selected
                        ? "border-primary border-2 shadow-lg scale-[1.05]"
                        : "border-[#E1E8ED] hover:border-primary/40 border hover:shadow-md"
                    }
                  `}
                >
                  {/* IMAGE */}
                  <div className=" sm:h-[150px] h-[120px] relative overflow-hidden flex items-center justify-center">
                    <AppImage
                      src={`https://gadiyadekho-media.s3.ap-south-1.amazonaws.com/Web-Media/Images/${cat.imagePath}`}
                      alt={cat.name}
                      width={150}
                      height={150}
                      skeletonClassName="sm:h-[140px] h-[120px]"
                      className="object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>

                  {/* TEXT */}
                  <h5
                    className={`mt-2 text-[14px] sm:text-[16px] font-semibold text-center transition truncate overflow-hidden w-full
                      ${
                        selected
                          ? "bg-gradient-to-r from-[#6366F1] to-[#EC4899] bg-clip-text text-transparent"
                          : "text-primary"
                      }
                    `}
                  >
                    {cat.name}
                  </h5>
                </div>
              );
            })}
      </div>
    </div>
  );
};

export default SelectCategory;
