"use client";

import React, { useState } from "react";
import ReactDOM from "react-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { motion } from "framer-motion";

import AddressModal from "./AddressModal";
import { FieldConfig, initialValues } from "@/types";
import { FORM_DEFINITION_IDS } from "@/shared/constants/contentId";
import showToast from "@/shared/utils/toast";
import { useUserFormSubmition } from "@/redux/services/content";
import { userDetailSchema } from "@/shared/validations/validationSchema";

type UserDetailsValues = typeof initialValues;

interface AskPriceModalProps {
  vehicleName: string;
  /**
   * trigger render-prop:
   * parent ko yaha se open() function milega,
   * jise wo button ke onClick me use karega.
   */
  trigger: (open: () => void) => React.ReactNode;
}

const AskPriceModal: React.FC<AskPriceModalProps> = ({
  vehicleName,
  trigger,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [submitUserForm, { isLoading }] = useUserFormSubmition();

  const handleOpen = () => setIsOpen(true);
  const handleClose = () => {
    setIsOpen(false);
    setAddressModalOpen(false);
  };

  const handleFormSubmit = async (values: UserDetailsValues) => {
    const payload = {
      formDefinitionId: FORM_DEFINITION_IDS.VEHICLE_PRICE,
      submittedDataJson: JSON.stringify({
        name: values.fullName,
        email: values.email,
        address: values.address,
        vehicleName: vehicleName,
      }),
      phoneNumber: values.phone,
      description: "",
    };

    try {
      const response = await submitUserForm(payload);

      if (response?.data?.succeeded) {
        showToast.success(
          response?.data?.message?.[0] || "Form submitted successfully"
        );
        handleClose();
      } else {
        showToast.error(
          response?.data?.message?.[0] || "Failed to submit form"
        );
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      showToast.error("Something went wrong");
    }
  };

  const fields: FieldConfig[] = [
    {
      name: "fullName",
      label: "Full Name",
      placeholder: "Enter your full name",
    },
    {
      name: "email",
      label: "Email (Optional)",
      type: "email",
      placeholder: "Enter your email (Optional)",
    },
    {
      name: "phone",
      label: "Phone Number",
      type: "tel",
      placeholder: "Enter your phone number",
    },
    {
      name: "address",
      label: "Address",
      customComponent: (setFieldValue, values) => (
        <>
          <div
            onClick={() => setAddressModalOpen(true)}
            className="border border-gray-200 p-3 rounded-xl bg-[#FAFAFA] cursor-pointer"
          >
            {values.address || "Select your address"}
          </div>
          {addressModalOpen && (
            <AddressModal
              onClose={() => setAddressModalOpen(false)}
              onSelectAddress={(address) => {
                setFieldValue("address", address);
                setAddressModalOpen(false);
              }}
            />
          )}
        </>
      ),
    },
  ];

  const modalContent = !isOpen ? null : (
    <div className="fixed inset-0 flex items-center justify-center z-[9999] bg-[#000000a3] bg-opacity-50">
      <div className="modal modal-open z-[9999]">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.2 }}
          className="modal-box rounded-tl-4xl rounded-br-4xl rounded-lg max-w-md bg-white relative"
        >
          <button
            type="button"
            className="btn btn-sm btn-circle btn-primary absolute top-4 right-4 bg-gradient-to-r from-primary to-secondary"
            onClick={handleClose}
          >
            ✖
          </button>

          {/* Static heading + description */}
          <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent text-center mt-4">
            Fill Your Details
          </h3>
          <p className="text-gray-600 mb-2 text-center text-sm">
            Please provide your details so we can share the price of{" "}
            <span className="font-semibold text-primary">{vehicleName}</span>{" "}
            with you.
          </p>

          {/* Details Form */}
          <Formik
            initialValues={initialValues}
            validationSchema={userDetailSchema}
            onSubmit={handleFormSubmit}
          >
            {({ setFieldValue, values }) => (
              <Form className="space-y-4 mt-4">
                {fields.map((field) => (
                  <label
                    key={field.name}
                    className="text-sm text-primary font-semibold capitalize floating-label w-full"
                  >
                    <span>{field.label}</span>
                    {field.customComponent ? (
                      field.customComponent(setFieldValue, values)
                    ) : (
                      <Field
                        name={field.name}
                        type={field.type || "text"}
                        placeholder={field.placeholder}
                        className="border border-gray-200 p-3 sm:p-4 rounded-xl bg-[#FAFAFA] w-full font-semibold shadow text-primary placeholder:text-primary focus:outline-0 focus:border-primary"
                      />
                    )}
                    <ErrorMessage
                      name={field.name}
                      component="div"
                      className="text-red-500 text-xs mt-1"
                    />
                  </label>
                ))}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-primary to-secondary text-white font-semibold flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  {isLoading ? (
                    <>
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    "Continue"
                  )}
                </button>
              </Form>
            )}
          </Formik>
        </motion.div>
      </div>
    </div>
  );

  return (
    <>
      {/* yaha se parent ko open() function milta hai */}
      {trigger(handleOpen)}
      {typeof document !== "undefined"
        ? ReactDOM.createPortal(modalContent, document.body)
        : null}
    </>
  );
};

export default AskPriceModal;
