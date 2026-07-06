import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface BankOfferModalProps {
  isOpen: boolean;
  onClose: () => void;
  formData: { fullName: string; mobile: string; email: string };
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onSubmit: (e: React.FormEvent) => void;
}

const BankOfferModal: React.FC<BankOfferModalProps> = ({
  isOpen,
  onClose,
  formData,
  onChange,
  onSubmit,
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !isOpen) return null;

  return createPortal(
    <>
      <div className="modal modal-open z-[9999]">
        <div className="modal-box rounded-tl-4xl rounded-br-4xl rounded-lg max-w-md">
          <button
            type="button"
            onClick={onClose}
            className="btn btn-sm btn-circle btn-primary absolute right-2 top-2"
          >
            ✕
          </button>

          <h3 className="font-bold text-lg text-primary">Get Offer from Bank</h3>
          <p className="text-sm text-gray-600 mt-1">
            Please fill in your details below. Our team will contact you shortly with the best EMI options available for your selected vehicle.
          </p>
          <form onSubmit={onSubmit} className="mt-4 space-y-4">
            {["fullName", "mobile", "email"].map((field) => (
              <div className="w-full" key={field}>
                <label className="text-sm text-primary font-semibold capitalize floating-label">
                  <span>
                    {field === "fullName" ? "Full Name" : field}
                  </span>
                  <input
                    type={field === "email" ? "email" : "text"}
                    name={field}
                    value={(formData as any)[field]}
                    onChange={onChange}
                    placeholder={`Enter your ${field === "fullName" ? "Full Name" : field}`}
                    className="border border-gray-200 p-4 rounded-xl bg-[#FAFAFA] w-full font-semibold shadow text-primary placeholder:text-primary focus:outline-0 focus:border-primary"
                    required
                  />
                </label>
              </div>
            ))}

            <div className="modal-action">
              <button type="submit" className="btn btn-primary rounded-full w-full">
                Submit
              </button>
            </div>
          </form>
        </div>
        <div className="modal-backdrop" onClick={onClose} />
      </div>
    </>,
    document.body
  );
};

export default BankOfferModal;
