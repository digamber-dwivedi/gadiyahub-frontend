"use client";

import { useState, useRef, useEffect, JSX } from "react";
import {
  FiX,
  FiUpload,
  FiTrash2,
  FiArrowLeft,
  FiArrowRight,
  FiCheck,
  FiUser,
  FiHome,
  FiCreditCard,
  FiMapPin,
  FiFileText,
  FiCamera,
} from "react-icons/fi";

interface DealerVerificationWizardProps {
  open: boolean;
  onClose: () => void;
}

interface FormData {
  visitingCard: File | null;
  shopFront: File | null;
  gstDoc: File | null;
  address: string; // still in state for consistency, but not bound to textarea
  aadhaarImage: File | null;
  panImage: File | null;
  selfie: File | null;
}

interface Step {
  title: string;
  subtitle: string;
  field: keyof FormData;
  icon?: JSX.Element;
  type?: "text" | "textarea" | "file";
  required?: boolean;
}

const DealerVerificationWizard = ({
  open,
  onClose,
}: DealerVerificationWizardProps) => {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<FormData>({
    visitingCard: null,
    shopFront: null,
    gstDoc: null,
    address: "",
    aadhaarImage: null,
    panImage: null,
    selfie: null,
  });
  const [confirmedFields, setConfirmedFields] = useState<Set<keyof FormData>>(
    new Set()
  );
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>(
    {}
  );

  const fileRefs = Object.keys(formData).reduce(
    (acc, key) => ({ ...acc, [key]: useRef<HTMLInputElement>(null) }),
    {} as Record<keyof FormData, React.RefObject<HTMLInputElement>>
  );

  const steps: Step[] = [
    {
      title: "Upload Your Business Visiting Card",
      subtitle: "Upload your business visiting card",
      field: "visitingCard",
      icon: <FiUser className="text-primary" />,
      type: "file",
      required: true,
    },
    {
      title: "Upload Your Business Front Image",
      subtitle: "Upload clear image of your Business front",
      field: "shopFront",
      icon: <FiHome className="text-green-500" />,
      type: "file",
      required: true,
    },
    {
      title: "Upload GST certificate/document image",
      subtitle: "Upload GST certificate/document image",
      field: "gstDoc",
      icon: <FiCreditCard className="text-purple-500" />,
      type: "file",
      required: true,
    },
    {
      title: "Business Address",
      subtitle: "Enter your complete business address",
      field: "address",
      icon: <FiMapPin className="text-red-500" />,
      type: "textarea",
      required: true,
    },
    {
      title: " Upload Aadhaar For Verification",
      subtitle: "Upload Aadhaar front image",
      field: "aadhaarImage",
      icon: <FiFileText className="text-orange-500" />,
      type: "file",
      required: false,
    },
    {
      title: "Upload PAN For Verification",
      subtitle: "Upload PAN card image",
      field: "panImage",
      icon: <FiCreditCard className="text-yellow-500" />,
      type: "file",
      required: false,
    },
    {
      title: " Upload Selfie For Verification",
      subtitle: "Upload a clear selfie for identity verification",
      field: "selfie",
      icon: <FiCamera className="text-pink-500" />,
      type: "file",
      required: true,
    },
    {
      title: "Review & Submit",
      subtitle: "Verify all details before submission",
      field: "selfie",
    }, // placeholder
  ];

  useEffect(() => {
    if (open) setStep(0);
  }, [open]);

  // ------------------ Handle File Input ------------------
  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    field: keyof FormData
  ) => {
    const file = e.target.files?.[0] ?? null;
    setFormData((prev) => ({ ...prev, [field]: file }));

    setErrors((prev) => {
      const copy = { ...prev };
      delete copy[field];
      return copy;
    });
  };

  const removeFile = (f: keyof FormData) => {
    setFormData((prev) => ({ ...prev, [f]: null }));
    if (fileRefs[f]?.current) fileRefs[f].current.value = "";
    setConfirmedFields((prev) => {
      const copy = new Set(prev);
      copy.delete(f);
      return copy;
    });
  };

  // ------------------ Navigation ------------------
  const nextStep = () => {
    const currentStep = steps[step];

    // Validate required fields
    if (currentStep.required) {
      if (currentStep.type === "file" && !formData[currentStep.field]) {
        setErrors((prev) => ({
          ...prev,
          [currentStep.field]: "This field is required",
        }));
        return;
      }

      if (currentStep.type === "textarea") {
        const textarea = document.querySelector("textarea");
        if (!textarea || !(textarea as HTMLTextAreaElement).value.trim()) {
          alert("Please enter a value to continue");
          return;
        }
      }
    }

    if (currentStep.type === "file" && formData[currentStep.field]) {
      setConfirmedFields((prev) => new Set(prev).add(currentStep.field));
    }

    if (step < steps.length - 1) setStep(step + 1);
  };

  const skipStep = () => {
    if (step < steps.length - 1) setStep(step + 1);
  };

  const prevStep = () => step > 0 && setStep(step - 1);

  const handleSubmit = () => {
    onClose();
  };

  // ------------------ Progress calculation ------------------
  const getFilledSteps = () =>
    steps.slice(0, -1).filter((s) => confirmedFields.has(s.field)).length;

  // ------------------ File Upload Component ------------------
  const FileUpload = ({
    field,
    label,
  }: {
    field: keyof FormData;
    label: string;
  }) => {
    const file = formData[field];
    const error = errors[field];

    return (
      <div className="space-y-1">
        <input
          type="file"
          ref={fileRefs[field]}
          className="hidden"
          accept="image/*"
          onChange={(e) => handleFileChange(e, field)}
        />
        {!file ? (
          <div
            onClick={() => fileRefs[field].current?.click()}
            className={`border-2 border-dashed rounded-2xl p-3 sm:p-8 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50/50 ${
              error ? "border-red-500" : "border-gray-300"
            }`}
          >
            <FiUpload className="w-6 h-6 text-primary mx-auto mb-4" />
            <p className="font-medium max-sm:text-sm">{label}</p>
            <p className="text-xs text-gray-400 mt-1">
              PNG, JPG, JPEG up to 5MB
            </p>
          </div>
        ) : (
          <div className="flex items-center border border-gray-300 p-4 rounded-2xl bg-white shadow-sm space-x-4">
            {typeof file !== "string" && (
              <img
                src={URL.createObjectURL(file)}
                alt="preview"
                className="w-20 h-20 object-cover rounded-lg border border-gray-300"
              />
            )}
            <div className="flex-1 min-w-0">
              {typeof file !== "string" && (
                <>
                  {" "}
                  <p className="font-medium text-sm truncate">
                    {file.name}
                  </p>{" "}
                  <p className="text-xs text-gray-500">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>{" "}
                </>
              )}
            </div>
            <button
              onClick={() => removeFile(field)}
              className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
            >
              <FiTrash2 />
            </button>
          </div>
        )}
        {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
      </div>
    );
  };

  // ------------------ Progress Bar ------------------
  const ProgressBar = () => {
    const filled = getFilledSteps();
    const total = steps.length - 1;
    const percent = Math.round((filled / total) * 100);

    return (
      <div className="px-4 py-3 bg-gray-50 border-b">
        <div className="flex justify-between mb-2 text-xs sm:text-sm">
          <span>
            {filled} of {total} Completed
          </span>
          <span>{percent}% Complete</span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-primary to-secondary h-2 rounded-full transition-all"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    );
  };

  // ------------------ Review Step ------------------
  const ReviewStep = () => (
    <div className="space-y-4">
      <div className="bg-gradient-to-br from-blue-50 to-pink-50 rounded-2xl p-4 border border-gray-300">
        <h3 className="font-semibold text-sm sm:text-lg flex items-center">
          <FiCheck className="w-5 h-5 text-green-500 mr-2" /> Almost Done!
          Review
        </h3>
        <p className="text-sm text-gray-600">
          Click on any item below to edit.
        </p>
      </div>
      <div className="grid gap-3 max-h-96 overflow-y-auto pr-2">
        {steps.slice(0, -1).map((s, i) => {
          const isFilled = confirmedFields.has(s.field);
          const v = formData[s.field];
          return (
            <div
              key={i}
              onClick={() => setStep(i)}
              className="cursor-pointer bg-white border border-gray-300 rounded-xl p-4 hover:shadow-md flex space-x-3"
            >
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-sm font-semibold text-primary">
                  {i + 1}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-sm">{s.title}</h4>
                <p
                  className={`text-sm ${
                    isFilled ? "text-green-600" : "text-red-500"
                  }`}
                >
                  {isFilled ? "✓ Provided" : "✗ Pending"}
                </p>
                {s.type !== "file" && v && (
                  <p className="text-xs text-gray-500 truncate">{String(v)}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  // ------------------ Render Field ------------------
  const RenderField = (s: Step) => {
    if (s.type === "file")
      return <FileUpload field={s.field} label={s.title} />;

    if (s.type === "textarea") {
      // Static local-only textarea
      let value = "";
      return (
        <div className="space-y-2">
          <label className="block text-sm font-medium">{s.title}</label>
          <textarea
            rows={4}
            onChange={(e) => (value = e.target.value)}
            className="w-full border rounded-lg p-2 resize-none !outline-none border-gray-300"
            placeholder="Enter your complete business address"
          />
        </div>
      );
    }

    return null;
  };

  if (!open) return null;
  const current = steps[step];

  return (
    <div className="modal modal-open px-2">
      <div className="modal-box max-w-2xl w-full p-0 overflow-hidden bg-white rounded-2xl shadow-xl ">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-[#4998ff] p-3 sm:p-6 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 btn btn-ghost btn-circle text-white hover:bg-white/20 "
          >
            <FiX />
          </button>
          <div className="flex items-center space-x-2 mb-2">
            {current.icon && (
              <div className=" w-8 sm:w-10  h-8 sm:h-10 bg-white/20 rounded-full flex items-center justify-center max-sm:hidden">
                {current.icon}
              </div>
            )}
            <div>
              <h3 className="font-bold text-base sm:text-lg md:text-2xl">
                {current.title}
              </h3>
              <p className="text-blue-100 text-sm">{current.subtitle}</p>
            </div>
          </div>
        </div>

        <ProgressBar />

        {/* Content */}
        <div className="p-4">
          {step === steps.length - 1 ? (
            <ReviewStep />
          ) : (
            <RenderField {...current} />
          )}
        </div>

        {/* Footer */}
        <div className="modal-action p-3 sm:p-6 bg-gray-50 border-t flex justify-between">
          {step > 0 && (
            <button
              onClick={prevStep}
              className="btn btn-outline border-gray-300"
            >
              <FiArrowLeft className="mr-2" /> Back
            </button>
          )}
          <div className="flex space-x-3">
            {step < steps.length - 1 && (
              <>
                <button
                  onClick={skipStep}
                  className="btn btn-outline border-gray-300 max-sm:text-sm"
                >
                  Skip
                </button>
                <button
                  onClick={nextStep}
                  className="btn bg-gradient-to-r from-primary to-secondary text-white max-sm:text-sm"
                >
                  Continue <FiArrowRight className="ml-2" />
                </button>
              </>
            )}
            {step === steps.length - 1 && (
              <button
                onClick={handleSubmit}
                className="btn bg-gradient-to-r from-primary to-[#4998ff] text-white"
              >
                <FiCheck className="mr-2" /> Submit Verification
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DealerVerificationWizard;
