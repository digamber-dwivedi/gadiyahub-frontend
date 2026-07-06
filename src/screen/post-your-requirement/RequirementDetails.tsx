"use client";
import { useStaticPagePlacement } from "@/redux/services/content";
import { STATIC_PAGE_KEY } from "@/shared/constants";
import { REQUIREMENT_CONTENT } from "@/shared/ui-texts/requirementContent";
import { createSectionMap } from "@/shared/utils/createSectionMap";
import Image from "next/image";
import React from "react";

const RequirementDetails = () => {
  const { data } = useStaticPagePlacement({
    pagekey: STATIC_PAGE_KEY.POST_REQUIREMENT,
  });

  const sectionsMap = createSectionMap(data?.data?.sections);
  const postRequirementImage = sectionsMap["Post Requirement Image"] || [];

  const getImageByKey = (key: string) => {
    return (
      postRequirementImage.find((img: any) =>
        img.mediaKey.toLowerCase().includes(key.toLowerCase()),
      )?.url || null
    );
  };

  return (
    <section className="bg-gray-50 py-7 sm:py-12">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        {REQUIREMENT_CONTENT.map((item, idx) => {
          const apiImage = getImageByKey(item.title);
          const finalImage = apiImage || item.image || null;

          return (
            <div key={idx} className="grid md:grid-cols-2 gap-8 items-center">
              {item.imageFirst && finalImage && (
                <div className="relative w-full order-1 md:order-none">
                  <Image
                    src={finalImage}
                    alt={item.title}
                    width={500}
                    height={400}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover rounded-md"
                  />
                </div>
              )}

              <div>
                <h3 className="sm:text-3xl text-xl text-primary font-semibold mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 mb-4 max-w-[500px] max-sm:text-sm">
                  {item.description}
                </p>
                <ul className="list-disc pl-6 text-gray-700 max-sm:text-sm space-y-2">
                  {item.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>

              {!item.imageFirst && finalImage && (
                <div className="w-full">
                  <Image
                    src={finalImage}
                    alt={item.title}
                    width={500}
                    height={400}
                    className="w-full h-auto rounded-md"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default RequirementDetails;
