"use client";
import { DetailsForm, SectionWrapper } from "@/components/comman";
import { useUserFormSubmition } from "@/redux/services/content";

import { FORM_DEFINITION_IDS } from "@/shared/constants/contentId";
import showToast from "@/shared/utils/toast";
import { userDetailSchema } from "@/shared/validations/validationSchema";
import React from "react";

const InsuranceInfoAndForm = () => {
  const [submitUserForm] = useUserFormSubmition();

  const handleFormSubmit = async (values: any) => {
    const payload = {
      formDefinitionId: FORM_DEFINITION_IDS.VEHICLE_INSURANCE,
      submittedDataJson: JSON.stringify({
        name: values.fullName,
        email: values.email,
        address: values.address,
      }),
      phoneNumber: values.phone,
      description: "",
    };

    try {
      const response = await submitUserForm(payload);
      if (response?.data?.succeeded) {
        showToast.success(
          response?.data?.message[0] || "Form submitted successfully",
        );
        return true;
      } else {
        showToast.error("Failed to submit form");
        return false;
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      showToast.error("Something went wrong");
      return false;
    }
  };

  return (
    <SectionWrapper className="mx-auto my-8 lg:my-10 grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-10 items-center !bg-white !border-0">
      {/* Left Info Section */}
      <div>
        <h2 className="sm:text-xl text-lg md:text-2xl lg:text-3xl font-bold mb-3 sm:mb-4 text-transparent bg-gradient-to-r from-primary to-secondary bg-clip-text">
          RC is Not Possible Without Insurance
        </h2>
        <ul className="list-disc list-inside text-gray-700 space-y-3 mb-4 sm:mb-6 text-xs sm:text-sm lg:text-base">
          <li>
            Insurance is necessary to get your RC approved at the RTO office.
          </li>
          <li>
            Without valid insurance, you cannot perform vehicle-related tasks at
            the RTO.
          </li>
          <li>Insurance protects both your vehicle and yourself.</li>
        </ul>
        <p className="text-gray-700 mb-3 sm:mb-4 text-xs sm:text-sm lg:text-base">
          Find the best insurance offers for your car at{" "}
          <span className="font-medium text-primary">GadiyaHub.com</span>.
        </p>
        <ol className="list-decimal list-inside text-gray-700 space-y-2 text-xs sm:text-sm lg:text-base mb-4 sm:mb-6">
          <li>What is insurance?</li>
          <li>Why is it necessary?</li>
          <li>What is the claim process?</li>
          <li>Click here for answers to all these questions.</li>
        </ol>
        <button className="sm:px-6 py-2 px-3 cursor-pointer sm:py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-full shadow-md hover:shadow-lg transition-shadow duration-300 max-md:text-sm">
          Get All Information &raquo;
        </button>
      </div>

      {/* Right Form Section */}
      <DetailsForm
        title="User Details"
        buttonText="Submit Query"
        initialValues={{ fullName: "", email: "", phone: "", address: "" }}
        validationSchema={userDetailSchema}
        handleFormSubmit={(values) => handleFormSubmit(values)}
      />
    </SectionWrapper>
  );
};

export default InsuranceInfoAndForm;
