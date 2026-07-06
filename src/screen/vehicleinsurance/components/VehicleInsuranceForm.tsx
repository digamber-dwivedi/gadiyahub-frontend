"use client";
import { DetailsForm } from "@/components/comman";
import { SectionHeading } from "@/components/ui/heading";
import { useUserFormSubmition } from "@/redux/services/content";
import { FORM_DEFINITION_IDS } from "@/shared/constants/contentId";
import showToast from "@/shared/utils/toast";
import { userDetailSchema } from "@/shared/validations/validationSchema";
import React from "react";
import { FaStar } from "react-icons/fa";

const VehicleInsuranceForm: React.FC = () => {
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
          response?.data?.message[0] || "Form submitted successfully"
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

  // const handleOtpVerify = () => {
  //   if (otp.length !== 6) {
  //     alert("Please enter a valid 6-digit OTP.");
  //     return;
  //   }
  //   alert(`OTP Verified for number ${phone}`);
  //   setIsOtpModalOpen(false);
  // };

  return (
    <section className="bg-gradient-to-r from-white to-gray-50 py-0 sm:py-10 mt-0">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 grid md:grid-cols-2 gap-8 items-center">
        {/* LEFT CONTENT */}
        <div className="max-md:hidden">
          <p className="text-sm text-primary font-semibold max-md:hidden">
            <FaStar className="inline text-[#A854E9] mr-1" />
            Vehicle Insurance Made Simple
          </p>
          <h2 className="sm:text-3xl text-xl font-bold mt-2">
            Get the Best{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Insurance
            </span>{" "}
            for Your New or Used Vehicle
          </h2>
          <p className="mt-3 text-gray-600 sm:text-base text-sm max-w-[500px]">
            Submit your insurance details and our team will connect with you to
            provide quick, reliable, and affordable vehicle insurance options.
          </p>
          <ul className="mt-6 space-y-3 text-gray-700 text-sm sm:text-base">
            <li>✅ Coverage options tailored for all types of vehicles.</li>
            <li>✅ Choose from cost-effective plans that suit your budget.</li>
            <li>
              ✅ Work with verified insurance partners and get expert help.
            </li>
            <li>✅ Get your insurance done in a few easy steps.</li>
          </ul>
        </div>
        <div className="md:hidden">
          <SectionHeading
            subtitle="Fill Details"
            title="Fast & Affordable Vehicle Insurance"
          />
          <ul className="list-disc list-inside text-sm text-start space-y-2">
            <li>
              Vehicle insurance is essential for financial protection against
              accidents, theft or damage, and is mandatory by law in India. and
              ensures your peace of mind{" "}
            </li>
            <li>
              Get best premium for car, bike, truck, Bus & all types vehicles –
              submit your query and our team will contact you soon.
            </li>
          </ul>
        </div>

        {/* RIGHT FORM */}
        <DetailsForm
          title="User Details"
          buttonText="Submit Query"
          initialValues={{ fullName: "", email: "", phone: "", address: "" }}
          validationSchema={userDetailSchema}
          handleFormSubmit={(values) => handleFormSubmit(values)}
        />
      </div>
      {/* OTP MODAL */}
      {/* {isOtpModalOpen &&
        createPortal(
          <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
            <div className="bg-white rounded-3xl shadow-xl p-6 w-full max-w-md border border-primary relative">
              <h2 className="text-xl font-bold text-primary mb-4">Enter OTP</h2>
              <p className="text-gray-600 mb-4">
                OTP has been sent to <strong>{phone}</strong>
              </p>
              <input
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter 6-digit OTP"
                maxLength={6}
                className="w-full border p-3 rounded-xl focus:outline-none mb-4"
              />
              <button
                onClick={handleOtpVerify}
                className="w-full bg-gradient-to-r from-primary to-secondary text-white py-3 rounded-full font-semibold shadow"
              >
                Verify OTP
              </button>
              <button
                type="button"
                onClick={() => setIsOtpModalOpen(false)}
                className="w-full border border-gray-300 py-3 rounded-full font-semibold mt-2"
              >
                Cancel
              </button>
            </div>
          </div>,
          document.body
        )} */}
    </section>
  );
};

export default VehicleInsuranceForm;
