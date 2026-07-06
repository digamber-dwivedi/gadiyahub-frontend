"use client";

import React, { useState } from "react";
import ReactDOM from "react-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import AddressModal from "./AddressModal";
import { ExtendedModalProps, FieldConfig, initialValues } from "@/types";

import { motion } from "framer-motion";
import { userDetailSchema } from "@/shared/validations/validationSchema";

const UserDetailsModal: React.FC<ExtendedModalProps> = ({
  title,
  isOpen,
  onClose,  
  onSubmitOtp,
  onSubmitDetails,
  defaultPhoneNumber = "",
  detailsTitle = "Fill Your Details",
  detailsDescription = "Please provide your details so we can process your loan eligibility.",
  otpDescription = "We have sent an OTP to your phone.",
}) => {
  const [addressModalOpen, setAddressModalOpen] = useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleClose = () => {
    // setShowOtp(false);
    setPhoneNumber("");
    setLoading(false);
    onClose();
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

  const modalContent = (
    <div className="fixed inset-0 flex items-center justify-center z-[9999] bg-[#000000a3] bg-opacity-50">
      <div className="modal modal-open z-[9999]">
        <div className="modal-box rounded-tl-4xl rounded-br-4xl rounded-lg max-w-md bg-white">
          <button
            type="button"
            className="btn btn-sm btn-circle btn-primary absolute top-4 right-4 bg-gradient-to-r from-primary to-secondary"
            onClick={handleClose}
          >
            ✖
          </button>

          <h3 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent text-center mt-4">
            {detailsTitle}
            {/* {showOtp ? "Enter OTP" : detailsTitle} */}
          </h3>
            <p className="text-gray-600 mb-4 text-center">{detailsDescription}</p>
          {/* {showOtp ? (
            <p className="text-gray-600 mb-4 text-center">
              {otpDescription} <strong className="block">{phoneNumber}</strong>
            </p>
          ) : (
            <p className="text-gray-600 mb-4 text-center">{detailsDescription}</p>
          )} */}

          {/* Details Form */}
  
            <Formik
              initialValues={{
                ...initialValues,
                phone: defaultPhoneNumber || initialValues.phone,
              }}
              validationSchema={userDetailSchema}
              onSubmit={async (values, { resetForm }) => {
                setLoading(true);
                const isSuccess = await onSubmitDetails(values);
                setLoading(false);
                if (isSuccess) {
                  setPhoneNumber(values.phone);
                  // setShowOtp(true);
                  handleClose()
                  resetForm();
                }
              }}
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
                        className="text-red-500 text-sm"
                      />
                    </label>
                  ))}
                  <motion.button
                    type="submit"
                    disabled={loading}
                    animate={{ scale: loading ? 0.95 : 1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="w-full bg-gradient-to-r from-primary to-secondary text-white py-3 rounded-full font-semibold shadow mt-4 flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      title
                    )}
                  </motion.button>
                </Form>
              )}
            </Formik>
    

          {/* OTP Form */}
          {/* {showOtp && (
            <Formik
              initialValues={{ otp: "" }}
              validationSchema={otpSchema}
              onSubmit={(values, { resetForm }) => {
                setLoading(true);
                onSubmitOtp(values.otp);
                setLoading(false);
                resetForm();
                handleClose();
              }}
            >
              <Form className="space-y-4 mt-4">
                <label className="text-sm text-primary font-semibold capitalize floating-label w-full">
                  <span>OTP</span>
                  <Field
                    name="otp"
                    type="text"
                    maxLength={6}
                    placeholder="Enter OTP"
                    className="border border-gray-200 p-3 sm:p-4 rounded-xl bg-[#FAFAFA] w-full font-semibold shadow text-primary placeholder:text-primary focus:outline-0 focus:border-primary"
                  />
                  <ErrorMessage
                    name="otp"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </label>
                <motion.button
                  type="submit"
                  disabled={loading}
                  animate={{ scale: loading ? 0.95 : 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  className="w-full bg-gradient-to-r from-primary to-secondary text-white py-3 rounded-full font-semibold shadow mt-4 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    "Verify OTP"
                  )}
                </motion.button>
              </Form>
            </Formik>
          )} */}
        </div>
      </div>
    </div>
  );

  return ReactDOM.createPortal(modalContent, document.body);
};

export default UserDetailsModal;
