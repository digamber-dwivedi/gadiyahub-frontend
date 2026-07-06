// EMICalculator.tsx
"use client";

import React, { useEffect, useState } from "react";
import { RippleButton } from "@/components/ui/button";
import { UserDetailsModal } from "@/components/comman";
import { FORM_DEFINITION_IDS } from "@/shared/constants/contentId";
import showToast from "@/shared/utils/toast";
import { useUserFormSubmition } from "@/redux/services/content";

interface EMICalculatorProps {
  vehicleName?: string;
  onRoadPrice?: number; // On-road price from parent
  categoryId?: number; // On-road price from parent
}

const SNAP_STEP = 5000;

const snapToNearestStep = (value: number, step = SNAP_STEP) =>
  Math.round(value / step) * step;

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(v, b));

const EMICalculator: React.FC<EMICalculatorProps> = ({
  vehicleName,
  onRoadPrice,
  categoryId,
}) => {
  // Base price from props
  const [rawVehiclePrice, setRawVehiclePrice] = useState<number>(
    onRoadPrice ?? 0
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [submitUserForm] = useUserFormSubmition();
  // Re-sync when parent changes onRoadPrice
  useEffect(() => {
    setRawVehiclePrice(onRoadPrice ?? 0);
  }, [onRoadPrice]);

  const [downPaymentPercent, setDownPaymentPercent] = useState<number>(10);
  const [sliderTouched, setSliderTouched] = useState<boolean>(false);
  const [interestRate, setInterestRate] = useState<number>(9.5); // default interest
  const defaultDuration =categoryId == 1 ? 36 : 60
  const [duration, setDuration] = useState<number>(defaultDuration); // default 60 months

  // Reset DP when price changes
  useEffect(() => {
    setDownPaymentPercent(10);
    setSliderTouched(false);
  }, [rawVehiclePrice]);

  const computeDownPaymentAmountFromPercent = (
    percent: number,
    snap: boolean
  ) => {
    const intended = (rawVehiclePrice * percent) / 100;
    if (!snap) {
      return clamp(intended, 0, rawVehiclePrice);
    }
    const snapped = clamp(
      snapToNearestStep(intended, SNAP_STEP),
      0,
      rawVehiclePrice
    );

    if (snapped >= rawVehiclePrice - SNAP_STEP / 2) {
      return rawVehiclePrice;
    }
    return snapped;
  };

  const downPaymentAmount = computeDownPaymentAmountFromPercent(
    downPaymentPercent,
    sliderTouched
  );

  const displayedDownPaymentPercent = (() => {
    if (rawVehiclePrice <= 0) return 0;
    if (downPaymentAmount >= rawVehiclePrice - 1e-6) return 100;
    const pct = (downPaymentAmount / rawVehiclePrice) * 100;
    return Number(pct.toFixed(2));
  })();

  const onDownPaymentSliderChange = (valueStr: string) => {
    const rawPct = Number(valueStr || 0);
    if (rawVehiclePrice <= 0) {
      setDownPaymentPercent(rawPct);
      setSliderTouched(true);
      return;
    }

    setSliderTouched(true);
    const snappedAmount = computeDownPaymentAmountFromPercent(rawPct, true);
    const derivedPct =
      snappedAmount >= rawVehiclePrice - 1e-6
        ? 100
        : Number(((snappedAmount / rawVehiclePrice) * 100).toFixed(2));

    setDownPaymentPercent(derivedPct);
  };

  const loanAmount = Math.max(rawVehiclePrice - downPaymentAmount, 0);
  const monthlyInterestRate = interestRate / 12 / 100;
  const safeDuration = Math.max(1, Math.floor(duration) || 1);
  const isZeroInterest = Math.abs(monthlyInterestRate) < 1e-12;

  const emiRaw =
    loanAmount <= 0
      ? 0
      : isZeroInterest
      ? loanAmount / safeDuration
      : (loanAmount *
          monthlyInterestRate *
          Math.pow(1 + monthlyInterestRate, safeDuration)) /
        (Math.pow(1 + monthlyInterestRate, safeDuration) - 1);

  const emi = Math.trunc(Number(emiRaw.toFixed(2)));

  const totalPayment = emi * safeDuration;
  const interestAmount = Math.max(0, totalPayment - loanAmount);

  const durations = [12, 18, 24, 30, 36, 42, 48, 54, 60, 66, 72, 78, 84];
  const handleFormSubmit = async (values: any) => {
    const payload = {
      formDefinitionId: FORM_DEFINITION_IDS.EMI_CALCULATOR,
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
    <div className="bg-white sm:shadow-sm rounded-xl w-full p-1 max-sm:py-2 sm:p-2 border border-gray-200 sticky top-1">
      {/* Header */}
      <div className="flex items-center gap-1.5 mb-3">
        <div className="w-0.5 h-6 bg-gradient-to-b from-primary to-secondary rounded-full" />
        <h3 className="text-lg sm:text-xl font-bold text-gray-800">
          EMI Calculator
        </h3>
      </div>

      {/* Vehicle Info Card */}
      <div className="mb-3 p-3 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-100">
        <div className="flex justify-between items-start gap-2">
          <div className="flex-1">
            <div className="text-base sm:text-lg font-bold text-gray-800 line-clamp-2">
              {vehicleName || "Your Selected Vehicle"}
            </div>
            <p className="text-[11px] text-gray-500 mt-1">
              EMI is calculated on the on-road price you provide.
            </p>
          </div>

          <div className="flex flex-col items-end">
            <span className="text-[11px] font-medium text-gray-500">
              On-Road Price
            </span>
            <span className="text-sm sm:text-base font-bold text-primary">
              {rawVehiclePrice > 0
                ? "₹" + Math.round(rawVehiclePrice).toLocaleString("en-IN")
                : "—"}
            </span>
          </div>
        </div>
      </div>

      {/* EMI Display Card */}
      <div className="mb-3 p-3 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg border border-primary/20">
        <div className="text-center mb-2">
          <p className="text-sm font-medium text-gray-700 mb-1">Monthly EMI</p>
          <h2 className="text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
            ₹{emi.toLocaleString("en-IN")}
          </h2>
          <p className="text-xs text-gray-700 mt-1">
            {(100 - displayedDownPaymentPercent).toFixed(0)}% Loan on On-Road
            Price @ {interestRate.toFixed(1)}% for {safeDuration} Months
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-200">
          <div className="text-center p-2 bg-white rounded-md">
            <span className="block text-xs font-medium text-gray-500 mb-0.5">
              Loan Amount
            </span>
            <span className="text-sm font-bold text-gray-800">
              ₹{Math.round(loanAmount).toLocaleString("en-IN")}
            </span>
          </div>
          <div className="text-center p-2 bg-white rounded-md">
            <span className="block text-xs font-medium text-gray-500 mb-0.5">
              Total Interest
            </span>
            <span className="text-sm font-bold text-red-600">
              ₹{Math.round(interestAmount).toLocaleString("en-IN")}
            </span>
          </div>
        </div>
      </div>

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
                ₹{downPaymentAmount.toLocaleString("en-IN")}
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
          onChange={(e) => setInterestRate(Number(e.target.value))}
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
        <div className="grid grid-cols-5 sm:grid-cols-7 gap-2">
          {durations.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => setDuration(d)}
              className={`text-xs font-semibold py-2 px-1 rounded-sm transition-all duration-200 ${
                duration === d
                  ? "bg-gradient-to-r from-primary to-secondary text-white shadow-xs"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {d} M
            </button>
          ))}
        </div>
      </div>

      {/* CTA (optional – aap apna logic onClick me daal sakte ho) */}
      <RippleButton
        className="w-full rounded-lg py-3 bg-gradient-to-r from-primary to-secondary text-white font-bold text-sm shadow-md hover:shadow-lg transform hover:scale-[1.01] transition-all duration-200"
        onClick={() => setIsModalOpen(true)}
      >
        🏦 Get Best Bank Offers
      </RippleButton>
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

export default EMICalculator;
