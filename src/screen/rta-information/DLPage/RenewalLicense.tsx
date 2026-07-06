import { SectionWrapper } from "@/components/comman";
import {
  FaFileMedical,
  FaIdCard,
  FaRupeeSign,
  FaClock,
  FaRegCalendarCheck,
} from "react-icons/fa";
import { MdPayment, MdOutlineDocumentScanner } from "react-icons/md";
import { GiHealthPotion } from "react-icons/gi";
import { BsFillPatchCheckFill } from "react-icons/bs";
import { imagesProps } from "../type";
import Image from "next/image";

const RenewalLicense: React.FC<imagesProps> = ({ images, isLoading }) => {
  return (
    <SectionWrapper className="text-gray-800 !bg-white !border-0">
      <div className=" mx-auto ">
        {/* Header Section */}
        <div className="text-center mb-4 lg:mb-12">
          <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-full mb-2 lg:mb-4">
            <FaRegCalendarCheck className="text-primary text-2xl" />
          </div>
          <h1 className="xl:text-4xl lg:text-3xl sm:text-xl text-lg font-bold text-gray-900 mb-2 lg:mb-4">
            Renew Your <span className="text-primary">Driving License</span>
          </h1>
          <p className="lg:text-xl text-base text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Complete guide to license renewal with required documents and fee
            structure for a seamless process.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Image and Validity */}
          <div className="space-y-8 max-lg:hidden">
            {/* Image Section */}
            <div className="bg-white rounded-2xl p-6 shadow border border-gray-100">
              <div className="flex items-center justify-center gap-3 mb-4 ">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <FaIdCard className="text-primary text-xl" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Driving License
                </h2>
              </div>

              <div className="relative overflow-hidden rounded-xl">
                {isLoading ? (
                  <div className="w-full h-[350px] bg-gray-200 animate-pulse rounded-lg" />
                ) : images[0]?.url ? (
                  <Image
                    src={images[0].url}
                    alt="Driving License"
                    width={500}
                    height={300}
                    className="w-full h-auto rounded-lg transition-all duration-500 hover:scale-105"
                  />
                ) : null}
              </div>
            </div>

            {/* Validity Card */}
            <div className="bg-gradient-to-br from-green-50 to-white rounded-2xl p-6 shadow border border-green-100">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <FaClock className="text-green-600 text-xl" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  Validity After Renewal
                </h3>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-green-50 shadow-sm">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <GiHealthPotion className="text-primary text-lg" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Non-Transport License
                    </h4>
                    <p className="text-gray-700">
                      Valid for{" "}
                      <span className="text-primary font-bold">5 Years</span>
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      (Private Light Motor Vehicles)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-green-50 shadow-sm">
                  <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <FaFileMedical className="text-red-600 text-lg" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      Transport License
                    </h4>
                    <p className="text-gray-700">
                      Valid for{" "}
                      <span className="text-red-600 font-bold">3 Years</span>
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      (Commercial Heavy Vehicles)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Documents and Fees */}
          <div className="lg:space-y-8 max-md:space-y-3 max-md:block max-lg:flex gap-2">
            {/* Documents Required Card */}
            <div className="max-lg:flex-1 bg-gradient-to-br from-blue-50 to-white rounded-2xl p-3 lg:p-6 shadow border border-blue-100">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <MdOutlineDocumentScanner className="text-primary text-xl" />
                </div>
                <h3 className="md:text-xl  text-base sm:text-lg font-bold text-gray-900">
                  Required Documents
                </h3>
              </div>

              <div className="space-y-3">
                <div className="flex items-start gap-3 p-2 lg:p-3 bg-white rounded-lg border border-blue-50 shadow-sm">
                  <BsFillPatchCheckFill className="text-green-500 text-sm lg:text-lg mt-1 flex-shrink-0" />
                  <span className="text-gray-700 max-sm:text-xs max-lg:text-sm">
                    Original driving licence (expired or about to expire)
                  </span>
                </div>
                <div className="flex items-start gap-3 p-2 lg:p-3 bg-white rounded-lg border border-blue-50 shadow-sm">
                  <BsFillPatchCheckFill className="text-green-500 text-sm lg:text-lg mt-1 flex-shrink-0" />
                  <span className="text-gray-700 max-sm:text-xs max-lg:text-sm">
                    Form 9 (Application for renewal of DL)
                  </span>
                </div>
                <div className="flex items-start gap-3 p-2 lg:p-3 bg-white rounded-lg border border-blue-50 shadow-sm">
                  <BsFillPatchCheckFill className="text-green-500 text-sm lg:text-lg mt-1 flex-shrink-0" />
                  <span className="text-gray-700 max-sm:text-xs max-lg:text-sm">
                    Medical certificate - Form 1A (required for 40+ age)
                  </span>
                </div>
                <div className="flex items-start gap-3 p-2 lg:p-3 bg-white rounded-lg border border-blue-50 shadow-sm">
                  <BsFillPatchCheckFill className="text-green-500 text-sm lg:text-lg mt-1 flex-shrink-0" />
                  <span className="text-gray-700 max-sm:text-xs max-lg:text-sm">
                    Passport size photograph
                  </span>
                </div>
                <div className="flex items-start gap-3 p-2 lg:p-3 bg-white rounded-lg border border-blue-50 shadow-sm">
                  <BsFillPatchCheckFill className="text-green-500 text-sm lg:text-lg mt-1 flex-shrink-0" />
                  <span className="text-gray-700 max-sm:text-xs max-lg:text-sm">
                    Age and Address Proof (Aadhar, Voter ID, or Passport)
                  </span>
                </div>
              </div>
            </div>

            {/* Fee Structure Card */}
            <div className="max-lg:flex-1 bg-gradient-to-br from-amber-50 to-white rounded-2xl p-3 lg:p-6 shadow border border-amber-100">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                  <MdPayment className="text-amber-600 text-xl" />
                </div>
                <h3 className="md:text-xl  text-base sm:text-lg font-bold text-gray-900">
                  Fee Structure
                </h3>
              </div>

              <div className="space-y-2 sm:space-y-4">
                <div className="flex justify-between items-center p-2 lg:p-4 bg-white rounded-xl border border-amber-50 shadow-sm">
                  <div className="flex items-center gap-3">
                    <FaRupeeSign className="text-amber-500 text-sm lg:text-lg" />
                    <span className="text-gray-700 max-sm:text-xs max-lg:text-sm">
                      Renewal of driving licence (DL)
                    </span>
                  </div>
                  <span className="font-bold text-amber-600 max-sm:text-xs max-lg:text-sm">
                    ₹200*
                  </span>
                </div>

                <div className="flex justify-between items-center p-2 lg:p-4 bg-white rounded-xl border border-amber-50 shadow-sm">
                  <div className="flex items-center gap-3">
                    <FaRupeeSign className="text-amber-500 text-sm lg:text-lg" />
                    <span className="text-gray-700 max-sm:text-xs max-lg:text-sm">
                      Renewal after grace period (late fee)
                    </span>
                  </div>
                  <span className="font-bold text-amber-600 max-sm:text-xs max-lg:text-sm">
                    ₹300-1000*
                  </span>
                </div>

                <div className="flex justify-between items-center p-2 lg:p-4 bg-white rounded-xl border border-amber-50 shadow-sm">
                  <div className="flex items-center gap-3">
                    <FaRupeeSign className="text-amber-500 text-sm lg:text-lg" />
                    <span className="text-gray-700 max-sm:text-xs max-lg:text-sm">
                      Renewal of Commercial DL
                    </span>
                  </div>
                  <span className="font-bold text-amber-600 max-sm:text-xs max-lg:text-sm">
                    ₹250-500*
                  </span>
                </div>

                <div className="flex justify-between items-center p-2 lg:p-4 bg-white rounded-xl border border-amber-50 shadow-sm">
                  <div className="flex items-center gap-3">
                    <FaRupeeSign className="text-amber-500 text-sm lg:text-lg" />
                    <span className="text-gray-700 max-sm:text-xs max-lg:text-sm">
                      Smart Card Fee
                    </span>
                  </div>
                  <span className="font-bold text-amber-600 max-sm:text-xs max-lg:text-sm">
                    ₹200*
                  </span>
                </div>

                <div className="mt-4 bg-blue-50 rounded-xl p-2 lg:p-4 border border-blue-100">
                  <p className="text-xs sm:text-sm text-primary text-center">
                    <strong>Note:</strong> Fees may vary depending on your
                    state's RTO regulations. Please check with your local RTO
                    for the most accurate fee structure.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className=" mt-6 sm:mt-8 md:mt-12 bg-gradient-to-r from-blue-100 to-purple-100 rounded-2xl p-3 md:p-6 border border-blue-200">
          <h3 className="md:text-xl text-base sm:text-lg font-bold text-primary mb-4 text-center">
            Renewal Process Overview
          </h3>
          <div className="sm:grid flex overflow-auto sm:grid-cols-3 gap-2 md:gap-4">
            <div className="bg-white p-2 max-sm:max-w-[185px] max-sm:flex-shrink-0 md:p-4 rounded-xl text-center border border-blue-100">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-primary font-bold">1</span>
              </div>
              <h4 className="font-semibold text-gray-900 max-md:text-sm">
                Document Preparation
              </h4>
              <p className="text-sm text-gray-600 mt-2 max-md:text-xs">
                Gather all required documents before applying
              </p>
            </div>
            <div className="bg-white p-2 max-sm:max-w-[185px] max-sm:flex-shrink-0 md:p-4 rounded-xl text-center border border-blue-100">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-primary font-bold">2</span>
              </div>
              <h4 className="font-semibold text-gray-900 max-md:text-sm">
                Application Submission
              </h4>
              <p className="text-sm text-gray-600 mt-2 max-md:text-xs">
                Submit form online or at your nearest RTO
              </p>
            </div>
            <div className="bg-white p-2 max-sm:max-w-[185px] max-sm:flex-shrink-0 md:p-4 rounded-xl text-center border border-blue-100">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-primary font-bold">3</span>
              </div>
              <h4 className="font-semibold text-gray-900 max-md:text-sm">
                License Receival
              </h4>
              <p className="text-sm text-gray-600 mt-2 max-md:text-xs">
                Receive your renewed license via post or collect in person
              </p>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
export default RenewalLicense;
