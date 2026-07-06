import { imagesProps } from "../type";
import { SectionWrapper } from "@/components/comman";
import Image from "next/image";
import HsrpInfoSkeleton from "../Skeleton/HsrpInfoSkeleton";

const HsrpInfo: React.FC<imagesProps> = ({ images, isLoading }) => {
  return (
    <SectionWrapper
      className="w-full rounded-2xl relative bg-cover bg-center my-5 sm:my-10"
      style={{
        backgroundImage:
          !isLoading && images[1]?.url ? `url(${images[1].url})` : "none",
      }}
    >
      {isLoading && (
        <div className="absolute inset-0 bg-gray-200 animate-pulse rounded-2xl z-0" />
      )}

      <div className="relative z-10">
        {isLoading ? (
          <HsrpInfoSkeleton />
        ) : (
          <div className="relative mx-auto flex flex-col md:flex-row items-center gap-5 lg:gap-10 lg:px-4">
            <div className="relative flex justify-center items-center w-full md:w-1/2">
              {images[0]?.url ? (
                <Image
                  src={images[0]?.url}
                  alt="HSRP Person"
                  width={450}
                  height={300}
                  className="rounded-lg w-full max-w-[300px] md:max-w-[450px] object-cover"
                />
              ) : (
                <div className="w-full max-w-[300px] md:max-w-[450px] h-64 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 text-sm">
                  No Image
                </div>
              )}
            </div>
            <div className="w-full md:w-1/2 space-y-2 sm:space-y-4">
              <h2 className="text-xl md:text-2xl lg:text-3xl font-bold text-base-content">
                What is a <span className="text-primary">HSRP</span>
                <span className="font-medium text-lg lg:text-xl">
                  {" "}
                  (High Security Registration Plate)?
                </span>
              </h2>

              <p className="lg:text-base text-xs sm:text-sm text-base-content/80 leading-relaxed">
                HSRP is a government-approved number plate that is tamper-proof.
                It has the state code, RTO code, a unique laser code, and an
                IND/Ashoka Chakra hologram. In India, it is mandatory for all
                vehicles. It helps stop duplicate plates, makes it easier to
                track stolen vehicles, and keeps the same plate design across
                the country.
              </p>
              <div className="bg-base-200 rounded-xl shadow p-4">
                <h3 className="font-semibold text-base sm:text-lg flex items-center gap-2 text-success">
                  ✅ Purpose:
                </h3>
                <ul className="list-disc list-inside space-y-1 mt-2 text-sm lg:text-base-content/80">
                  <li>Stop fake or duplicate number plates</li>
                  <li>Make it easy to trace stolen vehicles</li>
                  <li>Keep a uniform plate design across India</li>
                </ul>
              </div>
            </div>
          </div>
        )}
      </div>
    </SectionWrapper>
  );
};

export default HsrpInfo;
