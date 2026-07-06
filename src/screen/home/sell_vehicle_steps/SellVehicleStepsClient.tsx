"use client";

import { useState } from "react";
import { CardLazyImage, SectionWrapper } from "@/components/comman";
import { texts } from "@/shared/ui-texts/texts";
import { APP_ROUTES } from "@/shared/constants";
import Link from "next/link";
import { MdGTranslate } from "react-icons/md";
import { ArrowSVG, Step } from "./Step";

type SellVehicleStepsProps = {
  images: {
    url: string;
    altText: string;
    mediaKey: string;
  }[];
};

export default function SellVehicleStepsClient({
  images,
}: SellVehicleStepsProps) {
  const [lang, setLang] = useState<"en" | "hi">("en");

  const sellText = texts.home.sections.sell[lang];
  const {
    title,
    intro,
    enterRC,
    addDetails,
    setPriceImages,
    getOffers,
    sellNow,
  } = sellText;

  const laptopImg = images.find((img) => img.mediaKey === "Laptop Image");
  const rcImg = images.find((img) => img.mediaKey === "RC Number Image");
  const addDetailImg = images.find(
    (img) => img.mediaKey === "Add Detail Image",
  );
  const priceImg = images.find((img) => img.mediaKey === "Set Price Image");
  const offersImg = images.find((img) => img.mediaKey === "Get Offers Image");

  return (
    <SectionWrapper className="bg-[url('/assets/images/ic_home/sell-vehicle-bg.webp')] bg-cover bg-center bg-no-repeat">
      <div className="mx-auto sm:px-4 px-0">
        {/* Language Selector */}
        <div className="flex items-center justify-end mb-3 gap-2 text-sm">
          <MdGTranslate className="text-xl text-primary" />
          <select
            className="border border-gray-300 bg-white rounded px-2 py-1"
            value={lang}
            onChange={(e) => setLang(e.target.value as "en" | "hi")}
          >
            <option value="hi">हिंदी</option>
            <option value="en">English</option>
          </select>
        </div>

        {/* Title */}
        <div className="mb-6 text-center relative">
          <h2 className="text-xl sm:text-xl lg:text-2xl font-extrabold text-primary leading-snug">
            {title}
          </h2>

          <div className="sm:w-36 w-24 h-0.5 mx-auto bg-primary rounded-full"></div>

          <p className="mt-2 sm:text-base text-sm text-gray-600 max-w-xl mx-auto px-4">
            {intro}
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-between">
          {/* Laptop Image */}
          <div className="relative w-full lg:w-1/2 flex justify-center">
            {laptopImg?.url && (
              <div className="box-border sm:size-100 lg:size-115 size-70 hidden sm:block">
                <CardLazyImage
                  src={laptopImg.url}
                  alt={laptopImg.altText || "Sell Vehicle Image"}
                  responsiveSizes="(max-width: 640px) 280px, (max-width: 1024px) 420px, 480px"
                  className="object-contain"
                />
              </div>
            )}
          </div>

          {/* Steps */}
          <div className="lg:w-1/2 relative flex flex-col items-start sm:space-y-8 space-y-5 ms-0 lg:ms-15 box-border">
            {/* Step 1 */}
            <Step
              img={rcImg}
              title={enterRC.title}
              description={enterRC.description}
            />
            <div className="ml-6 absolute top-10 -left-15 hidden sm:block">
              <ArrowSVG />
            </div>

            <Step
              img={addDetailImg}
              title={addDetails.title}
              description={addDetails.description}
            />
            <div className="ml-6 absolute top-35 -left-15 hidden sm:block">
              <ArrowSVG />
            </div>

            <Step
              img={priceImg}
              title={setPriceImages.title}
              description={setPriceImages.description}
            />

            <div className="ml-6 absolute top-60 -left-15 hidden sm:block">
              <ArrowSVG />
            </div>

            {/* Step 4 */}
            <Step
              img={offersImg}
              title={getOffers.title}
              description={getOffers.description}
            />

            <Link
              href={APP_ROUTES.SELL_VEHICLE}
              className="btn btn-primary w-full rounded-full"
            >
              {sellNow}
            </Link>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
