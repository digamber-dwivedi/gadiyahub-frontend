"use client";

import { SectionWrapper } from "@/components/comman";
import { texts } from "@/shared";
import { APP_ROUTES } from "@/shared/constants";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MdGTranslate } from "react-icons/md";

type SellVehicleStepsProps = {
  images: {
    url: string;
    altText: string;
    mediaKey: string;
  }[];
};

const SellVehicleSteps = ({ images }: SellVehicleStepsProps) => {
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

  // mapping for dynamic images from API
  const laptopImg = images.find((img) => img.mediaKey === "Laptop Image");
  const rcImg = images.find((img) => img.mediaKey === "RC Number Image");
  const addDetailImg = images.find(
    (img) => img.mediaKey === "Add Detail Image"
  );
  const priceImg = images.find((img) => img.mediaKey === "Set Price Image");
  const offersImg = images.find((img) => img.mediaKey === "Get Offers Image");

  return (
    <SectionWrapper className="bg-[url('/assets/images/ic_home/sell-vehicle-bg.webp')] bg-cover bg-center  bg-no-repeat max-lg:hidden">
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
          <h2 className="text-xl sm:text-xl lg:text-2xl font-extrabold text-gray-900 leading-snug">
            <span className="inline-block animate-pulse">✨</span>{" "}
            <span className="font-extrabold text-primary">{title}</span>{" "}
            <span className="inline-block animate-pulse">✨</span>
          </h2>
          <div className="sm:w-36 w-24 h-0.5 mx-auto bg-primary rounded-full"></div>
          <p className="mt-2 sm:text-base text-sm text-gray-600 max-w-xl mx-auto px-4">
            {intro}
          </p>
        </div>
        {/* Layout */}
        <div className="flex flex-col lg:flex-row items-center justify-between">
          {/* Laptop Image */}
          <div className="relative w-full lg:w-1/2 flex justify-center">
            {laptopImg?.url && (
              <div className="box-border sm:size-100 lg:size-120 size-70 hidden sm:block">
                <Image
                  src={laptopImg.url}
                  alt={laptopImg.altText || "Laptop"}
                  layout="responsive"
                  height={200}
                  width={200}
                  className="h-full w-full"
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

            {/* Step 2 */}
            <Step
              img={addDetailImg}
              title={addDetails.title}
              description={addDetails.description}
            />
            <div className="ml-6 absolute top-35 -left-15 hidden sm:block">
              <ArrowSVG />
            </div>

            {/* Step 3 */}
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
};

export default SellVehicleSteps;

const Step = ({
  img,
  title,
  description,
}: {
  img?: { url: string; altText: string };
  title: string;
  description: string;
}) => (
  <div className="flex gap-4 items-start box-border">
    <div className="sm:w-[80px] w-[55px] bg-white size-14 p-1 flex items-center justify-center rounded shadow-md border border-gray-200">
      {img?.url && (
        <Image
          src={img.url}
          alt={img.altText || title}
          width={40}
          height={40}
        />
      )}
    </div>
    <div className="w-5/6">
      <h4 className="font-bold sm:text-lg text-md text-gray-800">{title}</h4>
      <p className="text-sm text-gray-500 text-justify">{description}</p>
    </div>
  </div>
);

const ArrowSVG = () => (
  <svg
    width="30"
    height="85"
    viewBox="0 0 33 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M32.083 108.745C32.4947 108.7 32.7913 108.329 32.7454 107.917L31.998 101.208C31.9521 100.797 31.5812 100.5 31.1695 100.546C30.7579 100.592 30.4613 100.963 30.5072 101.375L31.1716 107.338L25.2085 108.002C24.7968 108.048 24.5003 108.419 24.5461 108.83C24.592 109.242 24.9629 109.539 25.3746 109.493L32.083 108.745ZM32 1L31.5597 0.392832C30.7873 0.952968 30.0051 1.54327 29.2165 2.16273L29.6798 2.75251L30.1432 3.34229C30.9168 2.73452 31.6837 2.15582 32.4403 1.60717L32 1ZM25.233 6.51046L24.7293 5.95479C23.3197 7.23261 21.9098 8.59552 20.5184 10.0381L21.0583 10.5588L21.5981 11.0794C22.9657 9.66141 24.3515 8.32184 25.7367 7.06614L25.233 6.51046ZM17.1625 14.88L16.5887 14.397C15.3444 15.8752 14.1313 17.4182 12.9648 19.0216L13.5712 19.4628L14.1777 19.9041C15.3226 18.3305 16.5138 16.8153 17.7363 15.3629L17.1625 14.88ZM10.3229 24.2972L9.68477 23.9031C8.6618 25.5592 7.69566 27.2679 6.80012 29.0252L7.46835 29.3658L8.13659 29.7063C9.0126 27.9873 9.95844 26.3143 10.9609 24.6914L10.3229 24.2972ZM5.05739 34.6629L4.36134 34.3836C3.6333 36.198 2.98614 38.0556 2.43294 39.953L3.15296 40.1629L3.87297 40.3728C4.41183 38.5247 5.04276 36.7133 5.75345 34.9423L5.05739 34.6629ZM1.81884 45.8235L1.08069 45.6907C0.735141 47.6117 0.491043 49.5667 0.360461 51.5521L1.10884 51.6013L1.85723 51.6505C1.984 49.723 2.22106 47.8238 2.557 45.9563L1.81884 45.8235ZM1.06288 57.4129L0.313821 57.4505C0.411077 59.3862 0.620962 61.3455 0.95357 63.3253L1.69321 63.2011L2.43284 63.0768C2.10996 61.1549 1.9063 59.2534 1.81193 57.3753L1.06288 57.4129ZM2.97769 68.8643L2.25663 69.0707C2.78567 70.9193 3.42581 72.7822 4.18463 74.6569L4.87984 74.3755L5.57505 74.0941C4.83585 72.2678 4.21303 70.4551 3.69874 68.658L2.97769 68.8643ZM7.32077 79.6464L6.65594 79.9935C7.53656 81.6801 8.51669 83.374 9.60161 85.0739L10.2338 84.6704L10.866 84.2669C9.80384 82.6027 8.84558 80.9463 7.9856 79.2992L7.32077 79.6464ZM13.5542 89.4462L12.9551 89.8974C14.0985 91.4157 15.3283 92.9375 16.6485 94.4615L17.2154 93.9705L17.7823 93.4794C16.4838 91.9804 15.2755 90.4852 14.1534 88.9951L13.5542 89.4462ZM21.1586 98.2493L20.6223 98.7736C21.9493 100.131 23.3503 101.489 24.8279 102.848L25.3356 102.296L25.8432 101.744C24.3845 100.402 23.0026 99.0626 21.6948 97.725L21.1586 98.2493ZM29.7089 106.127L29.2279 106.703C29.9788 107.33 30.7466 107.958 31.5317 108.586L32 108L32.4683 107.414C31.6918 106.793 30.9324 106.172 30.19 105.552L29.7089 106.127Z"
      fill="#20569C"
    />
  </svg>
);
