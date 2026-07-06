"use client";
import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { createPortal } from "react-dom";
import { FaCheck, FaSpinner } from "react-icons/fa";
import AddressModal from "./AddressModal";

type RelatedOption = {
  label: string;
  value: string;
  color?: "blue" | "green" | "violet";
};

interface DetailsFormProps {
  title?: string;
  subheading?: string
  buttonText?: string;
  initialValues: Record<string, any>;
  validationSchema: any;
  handleFormSubmit: (values: any) => Promise<boolean> | boolean;
  relatedOptions?: RelatedOption[];
}

const DetailsForm: React.FC<DetailsFormProps> = ({
  title = "Fill Details",
  subheading = "",
  buttonText = "Submit",
  initialValues,
  validationSchema,
  handleFormSubmit,
  relatedOptions = [],
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [address, setAddress] = useState("");
  const [selected, setSelected] = useState<string[]>([]);

  // toggle chip selection
  const toggleSelection = (value: string) => {
    setSelected((prev) =>
      prev.includes(value) ? prev.filter((v) => v !== value) : [...prev, value]
    );
  };

  return (
    <div className="bg-white shadow-lg rounded-3xl p-2 sm:p-6 border border-primary">
      <h3 className="text-lg md:text-2xl bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent font-bold">
        {title}
      </h3>
      <p className="max-[850px]:hidden max-md:inline max-lg:text-sm max-sm:text-xs max-sm:hidden">{subheading}</p>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={async (values, { setSubmitting, resetForm }) => {
          const success = await handleFormSubmit({
            ...values,
            related: selected,
          });
          setSubmitting(false);

          if (success) {
            resetForm(); // clear form fields
            setAddress(""); // clear address
            setSelected([]); // clear related options
          }
        }}
      >
        {({ setFieldValue, isSubmitting }) => (
          <Form className="space-y-2 md:space-y-4 mt-4">
            {/* Full Name */}
            <label className="text-sm text-primary font-semibold capitalize floating-label w-full">
              <span>Full Name</span>
              <Field
                name="fullName"
                type="text"
                placeholder="Enter your full name"
                className="border border-gray-200 p-4 rounded-xl bg-[#FAFAFA] w-full font-semibold shadow text-primary placeholder:text-primary focus:outline-0 focus:border-primary"
              />
              <ErrorMessage
                name="fullName"
                component="div"
                className="text-red-500 text-xs"
              />
            </label>

            {/* Email */}
            <label className="text-sm text-primary font-semibold capitalize floating-label w-full">
              <span>Email (Optional)</span>
              <Field
                name="email"
                type="email"
                placeholder="Enter your email (Optional)"
                className="border border-gray-200 p-4 rounded-xl bg-[#FAFAFA] w-full font-semibold shadow text-primary placeholder:text-primary focus:outline-0 focus:border-primary"
              />
              <ErrorMessage
                name="email"
                component="div"
                className="text-red-500 text-xs"
              />
            </label>

            {/* Phone */}
            <label className="text-sm text-primary font-semibold capitalize floating-label w-full">
              <span>Phone Number</span>
              <Field
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
                className="border border-gray-200 p-4 appearance-none no-spinner rounded-xl bg-[#FAFAFA] w-full font-semibold shadow text-primary placeholder:text-primary focus:outline-0 focus:border-primary"
              />
              <ErrorMessage
                name="phone"
                component="div"
                className="text-red-500 text-xs"
              />
            </label>

            {/* Address */}
            <label className="text-sm text-primary font-semibold capitalize floating-label w-full">
              <span>Address</span>
              <input
                type="text"
                value={address}
                name="address"
                placeholder="Click to select address"
                className="border border-gray-200 p-4 rounded-xl bg-[#FAFAFA] w-full font-semibold shadow text-primary placeholder:text-primary focus:outline-0 focus:border-primary cursor-pointer"
                readOnly
                onClick={() => setIsModalOpen(true)}
              />
              <ErrorMessage
                name="address"
                component="div"
                className="text-red-500 text-xs"
              />
            </label>

            {/* Related options */}
            {relatedOptions.length > 0 && (
              <div>
                <label className="text-xs text-gray-500">Related:</label>
                <div className="flex gap-1 sm:gap-4 mt-0 flex-wrap">
                  {relatedOptions.map((option) => {
                    const isSelected = selected.includes(option.value);
                    const selectedClass =
                      option.color === "blue"
                        ? "bg-primary border-primary"
                        : option.color === "green"
                          ? "bg-green-600 border-green-600"
                          : "bg-violet-600 border-violet-600";

                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => toggleSelection(option.value)}
                        className={`flex items-center gap-1 px-3 py-1 rounded-full border text-sm transition ${isSelected
                            ? `${selectedClass} text-white shadow`
                            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                          }`}
                      >
                        <span
                          className={`w-4 h-4 flex-shrink-0 flex items-center justify-center rounded-full border ${isSelected
                              ? "bg-white text-black border-white"
                              : "border-gray-400"
                            }`}
                        >
                          {isSelected && <FaCheck size={10} />}
                        </span>
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Submit button with spinner */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-secondary text-white py-3 rounded-full font-semibold shadow ${isSubmitting ? "opacity-70 cursor-not-allowed" : ""
                }`}
            >
              {isSubmitting ? (
                <FaSpinner className="animate-spin" />
              ) : (
                buttonText
              )}
            </button>

            {/* Address modal */}
            {isModalOpen &&
              createPortal(
                <AddressModal
                  onClose={() => setIsModalOpen(false)}
                  onSelectAddress={(selectedAddress) => {
                    setAddress(selectedAddress);
                    setFieldValue("address", selectedAddress);
                    setIsModalOpen(false);
                  }}
                />,
                document.body
              )}
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default DetailsForm;
