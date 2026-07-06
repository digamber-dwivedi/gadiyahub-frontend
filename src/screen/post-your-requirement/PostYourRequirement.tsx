"use client";
import React from "react";
import RequirementDetails from "./RequirementDetails";
import { SectionHeading } from "@/components/ui/heading";
import { DetailsForm } from "@/components/comman";

import { useUserFormSubmition } from "@/redux/services/content";
import showToast from "@/shared/utils/toast";
import { FORM_DEFINITION_IDS } from "@/shared/constants/contentId";
import { REQUIREMENT_HEADER_CARDS, REQUIREMENT_RELATED_OPTIONS, REQUIREMENT_SHORT_DESC } from "@/shared/ui-texts/requirementContent";
import { userDetailSchema } from "@/shared/validations/validationSchema";

const PostYourRequirement = () => {
  const [submitUserForm] = useUserFormSubmition();

  const handleFormSubmit = async (values: any) => {
    const payload = {
      formDefinitionId: FORM_DEFINITION_IDS.POST_REQUIREMENT,
      submittedDataJson: JSON.stringify({
        name: values.fullName,
        email: values.email,
        address: values.address,
        related: values.related,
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
      showToast.error("Something went wrong");
      return false;
    }
  };

  return (
    <div className="font-sans">
      {/* Header Section */}
      <section className="bg-gradient-to-r from-white to-gray-50 py-3 sm:py-10">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 grid md:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div>
            <h2 className="sm:text-3xl max-sm:hidden text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent inline">
              Post Your Requirement
            </h2>
            <div className="sm:hidden">
              <SectionHeading
                subtitle="Fill Details"
                title="Post Your Requirement"
                showUnderline
                align="center"
              />
            </div>
            <div className="mt-6 space-y-6 max-md:hidden">
              {REQUIREMENT_HEADER_CARDS.map((item) => (
                <div key={item.num} className="flex gap-2 sm:gap-4 sm:flex-col">
                  <span className="bg-primary text-white px-4 py-2 rounded-full w-7 sm:h-10 h-7 sm:w-10 flex items-center justify-center font-bold">
                    {item.num}
                  </span>
                  <p className="sm:text-lg text-sm max-w-[520px]">
                    <strong className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                      {item.title}
                    </strong>
                    <br />
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
            <div className="space-y-6 md:hidden">
              <p className="text-sm text-center">{REQUIREMENT_SHORT_DESC}</p>
            </div>
          </div>

          {/* Form Section */}
          <DetailsForm
            title="User Details"
            buttonText="Get Loan Offer"
            initialValues={{ fullName: "", email: "", phone: "", address: "" }}
            validationSchema={userDetailSchema}
            relatedOptions={REQUIREMENT_RELATED_OPTIONS}
            handleFormSubmit={(values) => handleFormSubmit(values)}
          />
        </div>
      </section>

      {/* Details Component */}
      <RequirementDetails />
    </div>
  );
};

export default PostYourRequirement;
