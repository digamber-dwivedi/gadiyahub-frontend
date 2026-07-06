"use client";
import React from "react";
import { FaStar } from "react-icons/fa";
import { FaAnglesRight } from "react-icons/fa6";
import { useUserFormSubmition } from "@/redux/services/content";
import showToast from "@/shared/utils/toast";
import { FORM_DEFINITION_IDS } from "@/shared/constants/contentId";
import { DetailsForm } from "@/components/comman";
import { userDetailSchema } from "@/shared/validations/validationSchema";

const VehicleLoanForm: React.FC = () => {
  const [submitUserForm] = useUserFormSubmition();

  const handleFormSubmit = async (values: any) => {
    const payload = {
      formDefinitionId: FORM_DEFINITION_IDS.VEHICLE_LOAN,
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

  return (
    <section className="py-2 sm:py-10">
      <div className="max-w-7xl mx-auto px-1 lg:px-6 grid md:grid-cols-2 sm:gap-8 gap-4 items-center">
        {/* LEFT CONTENT */}
        <div>
          <p className="text-sm text-primary font-semibold max-md:hidden">
            <FaStar className="inline text-[#A854E9] mr-1" />
            Easy Vehicle Loans at Low Interest Rates
          </p>
          <h2 className="sm:text-3xl text-xl font-bold md:mt-2">
            Get Quick{" "}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Loan
            </span>{" "}
            Approval for New or Used Vehicles
          </h2>
          <p className="mt-3 text-gray-600 sm:text-base text-sm max-w-[500px]">
            Submit your loan details and our team will connect with you to
            provide fast approval, flexible EMI options, and low-interest
            vehicle loans.
          </p>
          <ul className="mt-6 space-y-3 text-gray-700 text-sm sm:text-base">
            <li>
              ✅ Financing options available for all vehicle types (Cars, Truck,
              Pickup, Bus ).
            </li>
            <li className="max-md:hidden">
              ✅ Choose a repayment plan that fits your budget.
            </li>
            <li>✅ Access loan offers from verified Banks.</li>
            <li className="max-md:hidden">
              ✅ Get loan approval in minimal time with simple steps..
            </li>
          </ul>
          <a
            href="#check"
            className="bg-[#20569CCC] max-md:hidden border mt-4 border-[#20569CCC] shadow-[0px_4px_12.5px_0px_#4E756685] hover:text-[#20569CCC] text-white inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-semibold hover:bg-gray-100 transition"
          >
            Check Loan Eligibility <FaAnglesRight />
          </a>
        </div>

        {/* RIGHT FORM (Formik) */}
        <DetailsForm
          title="User Details"
          buttonText="Get Loan Offer"
          initialValues={{ fullName: "", email: "", phone: "", address: "" }}
          validationSchema={userDetailSchema}
          handleFormSubmit={(values) => handleFormSubmit(values)}
        />
      </div>
    </section>
  );
};

export default VehicleLoanForm;
