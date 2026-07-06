// CollapsibleControls.tsx
import React from "react";
import { RippleButton } from "@/components/ui/button";
import { UserDetailsModal } from "@/components/comman";

interface CollapsibleControlsProps {
  isOpen: boolean;
  rawVehiclePrice: number;
  downPaymentPercent: number;
  displayedDownPaymentPercent: number;
  downPaymentAmount: number;
  onDownPaymentSliderChange: (valueStr: string) => void;
  interestRate: number;
  onInterestRateChange: (val: number) => void;
  duration: number;
  onDurationChange: (val: number) => void;
  showAllDurations: boolean;
  onShowAllDurationsChange: (val: boolean) => void;
  onGetOffer?: () => void;
  isModalOpen: boolean;
  setIsModalOpen: (open: boolean) => void;
  handleFormSubmit: (values: any) => Promise<boolean>;
}

const durationsList = [12, 18, 24, 30, 36,42 , 48,54, 60, 66, 72, 78, 84];

const CollapsibleControls: React.FC<CollapsibleControlsProps> = ({
  isOpen,
  rawVehiclePrice,
  downPaymentPercent,
  displayedDownPaymentPercent,
  downPaymentAmount,
  onDownPaymentSliderChange,
  interestRate,
  onInterestRateChange,
  duration,
  onDurationChange,
  showAllDurations,
  onShowAllDurationsChange,
  onGetOffer,
  isModalOpen,
  setIsModalOpen,
  handleFormSubmit,
}) => {
  const visibleDurations = showAllDurations
    ? durationsList
    : durationsList.slice(0, 9);

  return (
    <div
      className={`overflow-hidden transition-all duration-300 mb-2 ${
        isOpen ? "max-h-[1200px] opacity-100" : "max-h-0 opacity-0"
      }`}
      aria-hidden={!isOpen}
    >
      {/* Down Payment Slider */}
      <div className="mb-3 mt-3">
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-semibold text-gray-700">
            Down Payment
          </label>
          <div className="flex items-center gap-2 bg-gray-50 px-3 py-1 rounded-md border border-gray-200">
            <div className="flex items-baseline gap-0.5">
              <span className="text-sm font-bold text-gray-800">
                {displayedDownPaymentPercent}%
              </span>
            </div>
            <div className="flex items-center gap-0.5">
              <span className="text-xs text-gray-500">(~</span>
              <span className="text-sm font-bold text-gray-800">
                ₹{Math.round(downPaymentAmount).toLocaleString("en-IN")}
              </span>
              <span className="text-xs text-gray-500">)</span>
            </div>
          </div>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          step={0.1}
          value={downPaymentPercent}
          onChange={(e) => onDownPaymentSliderChange(e.target.value)}
          disabled={rawVehiclePrice <= 0}
          className="w-full range range-primary range-sm"
        />

        <div className="flex justify-between text-xs font-medium text-gray-500">
          <span className="px-2 py-1 rounded">0%</span>
          <span className="px-2 py-1 rounded">100%</span>
        </div>
      </div>

      {/* Interest Rate Slider */}
      <div className="mb-3">
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-semibold text-gray-700">
            Interest Rate
          </label>
          <div className="bg-gray-50 px-3 py-1 rounded-md border border-gray-200">
            <span className="text-sm font-bold text-gray-800">
              {interestRate.toFixed(1)}%
            </span>
          </div>
        </div>
        <input
          type="range"
          min={0}
          max={30}
          step={0.1}
          value={interestRate}
          onChange={(e) => onInterestRateChange(Number(e.target.value))}
          className="w-full range range-primary range-sm"
        />
        <div className="flex justify-between text-xs font-medium text-gray-500">
          <span className="px-2 py-1 rounded">0%</span>
          <span className="px-2 py-1 rounded">30%</span>
        </div>
      </div>

      {/* Loan Duration */}
      <div className="mb-3">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Select Loan Duration
        </label>
        <div className="grid grid-cols-5 gap-2">
          {visibleDurations.map((d) => (
            <button
              key={d}
              onClick={() => onDurationChange(d)}
              className={`text-xs font-semibold py-2 px-1 rounded-sm transition-all duration-200 ${
                duration === d
                  ? "bg-gradient-to-r from-primary to-secondary text-white shadow-xs "
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {d} M
            </button>
          ))}

          {!showAllDurations && (
            <button
              onClick={() => onShowAllDurationsChange(true)}
              className="text-sm font-semibold py-2 px-2 rounded-md bg-white border border-primary text-primary hover:bg-primary/5 transition-all duration-200"
            >
              More
            </button>
          )}
        </div>
      </div>

      <RippleButton
        className="w-full rounded-lg py-3 bg-gradient-to-r from-primary to-secondary text-white font-bold text-sm shadow-md hover:shadow-lg transform hover:scale-[1.01] transition-all duration-200"
        onClick={() => {
          setIsModalOpen(true);
          if (onGetOffer) onGetOffer();
        }}
      >
        🏦 Get Best Bank Offers
      </RippleButton>

      <p className="text-xs text-center text-gray-500 mt-2">
        Our team will help you find the best financing options
      </p>

      <UserDetailsModal
        title="Continue"
        detailsTitle="Get Offer from Bank"
        detailsDescription="Please fill in your details below. Our team will contact you shortly with the best EMI options available for your selected vehicle."
        otpDescription="An OTP has been sent to your registered number."
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmitOtp={() => {}}
        onSubmitDetails={handleFormSubmit}
      />
    </div>
  );
};

export default CollapsibleControls;
