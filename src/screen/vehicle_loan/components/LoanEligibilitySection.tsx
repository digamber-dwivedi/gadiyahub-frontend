"use client";
import React, { useState } from "react";
import { SectionWrapper, UserDetailsModal } from "@/components/comman";
import { FaAnglesRight } from "react-icons/fa6";
import { useUserFormSubmition } from "@/redux/services/content";
import { handleFormSubmitUtil } from "../utils/loanFormUtils";
import { bankProps } from "../type";
import Image from "next/image";

const LoanEligibilitySection: React.FC<bankProps> = ({ images, isLoading }) => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitUserForm] = useUserFormSubmition();

  const handleSubmit = () => {
    if (!phoneNumber) return alert("Enter phone number");
    setIsModalOpen(true);
  };

  const handleFormSubmit = (values: any) =>
    handleFormSubmitUtil(values, submitUserForm);

  return (
    <div>
      <span id="check"></span>
      <SectionWrapper className="bg-white rounded-xl overflow-hidden !border-0 md:!pt-15 my-6 sm:my-10">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
            <div className="space-y-4">
              <div className="h-10 bg-gray-300 rounded-lg animate-pulse w-3/4"></div>
              <div className="h-6 bg-gray-300 rounded-lg animate-pulse w-1/2"></div>
              <div className="h-12 bg-gray-300 rounded-lg animate-pulse w-full"></div>
            </div>
            <div className="w-full h-[300px] bg-gray-300 animate-pulse rounded-lg"></div>
          </div>
        ) : (
          <div
            className="grid grid-cols-1 md:grid-cols-2 rounded-xl max-md:![background:_linear-gradient(54.51deg,_#20569C_3.18%,_#7CA6B1_107.73%)] [background-size:_100%_100%] bg-center bg-no-repeat"
            style={{
              backgroundImage: images[0]?.url ? `url(${images[0].url})` : "",
            }}
          >
            <div className="p-4 sm:p-6 lg:p-15 flex flex-col text-white">
              <h3 className="text-lg sm:text-2xl lg:text-5xl font-medium mb-3">
                Check Your <br className="max-md:hidden" /> Loan Eligibility
              </h3>
              <p className="text-blue-100 mb-5 text-sm sm:text-base">
                Enter your mobile number to check loan eligibility. Our team
                will contact you shortly with the best offers.
              </p>
              <div className="flex gap-2 bg-white p-2 rounded-2xl w-full md:w-fit">
                <input
                  type="number"
                  placeholder="Enter your Phone Number"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="p-2 sm:p-3 rounded-lg w-full md:w-64 text-black focus:outline-none appearance-none no-spinner max-sm:text-sm"
                />
                <button
                  onClick={handleSubmit}
                  className="bg-[#20569CCC] max-sm:text-sm border border-[#20569CCC] text-white px-4 sm:px-6 rounded-lg sm:rounded-2xl font-semibold flex items-center gap-2 hover:bg-gray-100 hover:text-[#20569CCC] transition"
                >
                  Submit <FaAnglesRight />
                </button>
              </div>
            </div>
            <div className="hidden md:block mb-10">
              {images[1]?.url && (
                <Image
                  src={images[1].url}
                  alt="Loan Eligibility"
                  loading="lazy"
                  className="w-full max-w-[550px] h-full object-contain rounded-lg"
                  width={550}
                  height={300}
                  style={{ transform: "translateY(-13%)" }}
                />
              )}
            </div>
          </div>
        )}
      </SectionWrapper>

      {/* ✅ User Modal */}
      <UserDetailsModal
        title="Continue"
        detailsTitle="Fill Your Details"
        detailsDescription="Please provide your details so we can process your loan eligibility."
        otpDescription="An OTP has been sent to your registered number."
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmitOtp={() => {}}
        onSubmitDetails={handleFormSubmit}
      />
    </div>
  );
};

export default LoanEligibilitySection;
